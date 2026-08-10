using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Entities;
using backend.DTOs;
using System;
using System.Linq;
using System.Threading.Tasks;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/users")]
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UsersController(AppDbContext context)
        {
            _context = context;
        }

        // GET /api/users
        // Truy xuất thông tin user cho staff và admin, có lọc tìm kiếm
        [HttpGet]
        [Authorize(Roles = "STAFF,ADMIN")]
        public async Task<IActionResult> GetUsers([FromQuery] string? search, [FromQuery] string? role)
        {
            var query = _context.Users.AsNoTracking();

            // Lọc theo từ khóa tìm kiếm (Tên, Email hoặc Số điện thoại)
            if (!string.IsNullOrWhiteSpace(search))
            {
                var term = search.Trim().ToLower();
                query = query.Where(u => u.FullName.ToLower().Contains(term) ||
                                         u.Email.ToLower().Contains(term) ||
                                         (u.PhoneNumber != null && u.PhoneNumber.Contains(term)));
            }

            // Lọc theo vai trò (USER, STAFF, ADMIN)
            if (!string.IsNullOrWhiteSpace(role))
            {
                var r = role.Trim().ToUpper();
                query = query.Where(u => u.Role == r);
            }

            var users = await query
                .OrderByDescending(u => u.CreatedAt)
                .Select(u => new UserDto
                {
                    Id = u.Id,
                    FullName = u.FullName,
                    Email = u.Email,
                    Role = u.Role,
                    PhoneNumber = u.PhoneNumber,
                    CreatedAt = u.CreatedAt
                })
                .ToListAsync();

            return Ok(users);
        }

        // PUT /api/users/{id}/role
        // Phân quyền vai trò người dùng (chỉ cho phép ADMIN thực hiện)
        [HttpPut("{id}/role")]
        [Authorize(Roles = "ADMIN")]
        public async Task<IActionResult> UpdateUserRole(int id, [FromBody] UpdateUserRoleDto request)
        {
            if (request == null || string.IsNullOrWhiteSpace(request.Role))
            {
                return BadRequest(new { message = "Dữ liệu yêu cầu không hợp lệ." });
            }

            var targetRole = request.Role.Trim().ToUpper();
            if (targetRole != "USER" && targetRole != "STAFF" && targetRole != "ADMIN")
            {
                return BadRequest(new { message = "Vai trò không hợp lệ. Phải là USER, STAFF hoặc ADMIN." });
            }

            // Ngăn cấm Admin tự thay đổi vai trò của chính mình
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier);
            if (userIdClaim != null && int.TryParse(userIdClaim.Value, out int currentUserId))
            {
                if (currentUserId == id)
                {
                    return BadRequest(new { message = "Bạn không thể tự thay đổi quyền hạn của chính mình." });
                }
            }

            var user = await _context.Users.FindAsync(id);
            if (user == null)
            {
                return NotFound(new { message = "Không tìm thấy người dùng." });
            }

            user.Role = targetRole;
            await _context.SaveChangesAsync();

            return Ok(new { message = "Cập nhật vai trò người dùng thành công!", userId = user.Id, role = user.Role });
        }
    }
}
