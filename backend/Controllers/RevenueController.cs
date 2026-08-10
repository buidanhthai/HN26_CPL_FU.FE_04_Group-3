using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using Microsoft.AspNetCore.Authorization;
using System;
using System.Linq;
using System.Threading.Tasks;
using System.Collections.Generic;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/revenue")]
    [Authorize(Roles = "ADMIN")]
    public class RevenueController : ControllerBase
    {
        private readonly AppDbContext _context;

        public RevenueController(AppDbContext context)
        {
            _context = context;
        }

        // GET /api/revenue/summary?from=2026-01-01&to=2026-12-31
        [HttpGet("summary")]
        public async Task<IActionResult> GetSummary([FromQuery] DateTime? from, [FromQuery] DateTime? to)
        {
            var fromDate = from ?? DateTime.UtcNow.AddMonths(-1);
            var toDate = to ?? DateTime.UtcNow;

            var paidInvoices = await _context.Invoices
                .Include(i => i.Booking)
                    .ThenInclude(b => b!.SpaceAsset)
                .Where(i => i.PaymentStatus == "Paid"
                         && i.CreatedAt >= fromDate
                         && i.CreatedAt <= toDate)
                .ToListAsync();

            var totalRevenue = paidInvoices.Sum(i => i.TotalAmount);
            var totalBookings = paidInvoices.Select(i => i.BookingId).Distinct().Count();

            // Doanh thu theo ngày
            var byDay = paidInvoices
                .GroupBy(i => i.CreatedAt.Date)
                .Select(g => new
                {
                    date = g.Key.ToString("yyyy-MM-dd"),
                    revenue = g.Sum(i => i.TotalAmount),
                    count = g.Count()
                })
                .OrderBy(x => x.date)
                .ToList();

            // Doanh thu theo loại phòng
            var byAssetType = paidInvoices
                .Where(i => i.Booking?.SpaceAsset != null)
                .GroupBy(i => i.Booking!.SpaceAsset!.AssetType)
                .Select(g => new
                {
                    assetType = g.Key,
                    revenue = g.Sum(i => i.TotalAmount),
                    count = g.Count()
                })
                .OrderByDescending(x => x.revenue)
                .ToList();

            // Top phòng doanh thu cao nhất
            var topAssets = paidInvoices
                .Where(i => i.Booking?.SpaceAsset != null)
                .GroupBy(i => new { i.Booking!.AssetId, i.Booking.SpaceAsset!.AssetName })
                .Select(g => new
                {
                    assetId = g.Key.AssetId,
                    assetName = g.Key.AssetName,
                    revenue = g.Sum(i => i.TotalAmount),
                    count = g.Count()
                })
                .OrderByDescending(x => x.revenue)
                .Take(5)
                .ToList();

            return Ok(new
            {
                from = fromDate.ToString("yyyy-MM-dd"),
                to = toDate.ToString("yyyy-MM-dd"),
                totalRevenue,
                totalBookings,
                byDay,
                byAssetType,
                topAssets
            });
        }
    }
}
