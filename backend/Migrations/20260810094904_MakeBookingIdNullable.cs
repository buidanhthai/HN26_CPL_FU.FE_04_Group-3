using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace backend.Migrations
{
    /// <inheritdoc />
    public partial class MakeBookingIdNullable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<int>(
                name: "BookingId",
                table: "Internal_Tasks",
                type: "int",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "int");

            migrationBuilder.UpdateData(
                table: "Booking",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "EndTime", "PaymentDeadline", "StartTime" },
                values: new object[] { new DateTime(2026, 8, 10, 9, 49, 4, 69, DateTimeKind.Utc).AddTicks(9840), new DateTime(2026, 8, 11, 11, 49, 4, 69, DateTimeKind.Utc).AddTicks(9050), new DateTime(2026, 8, 10, 9, 59, 4, 69, DateTimeKind.Utc).AddTicks(9667), new DateTime(2026, 8, 11, 9, 49, 4, 69, DateTimeKind.Utc).AddTicks(8859) });

            migrationBuilder.UpdateData(
                table: "Booking",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "CreatedAt", "EndTime", "StartTime" },
                values: new object[] { new DateTime(2026, 8, 10, 9, 49, 4, 69, DateTimeKind.Utc).AddTicks(9964), new DateTime(2026, 8, 12, 13, 49, 4, 69, DateTimeKind.Utc).AddTicks(9962), new DateTime(2026, 8, 12, 9, 49, 4, 69, DateTimeKind.Utc).AddTicks(9962) });

            migrationBuilder.UpdateData(
                table: "Booking",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "CreatedAt", "EndTime", "StartTime" },
                values: new object[] { new DateTime(2026, 8, 10, 9, 49, 4, 69, DateTimeKind.Utc).AddTicks(9968), new DateTime(2026, 8, 10, 11, 49, 4, 69, DateTimeKind.Utc).AddTicks(9967), new DateTime(2026, 8, 10, 8, 49, 4, 69, DateTimeKind.Utc).AddTicks(9966) });

            migrationBuilder.UpdateData(
                table: "Internal_Tasks",
                keyColumn: "Id",
                keyValue: 1,
                column: "CreatedAt",
                value: new DateTime(2026, 8, 10, 9, 49, 4, 76, DateTimeKind.Utc).AddTicks(6411));

            migrationBuilder.UpdateData(
                table: "Internal_Tasks",
                keyColumn: "Id",
                keyValue: 2,
                column: "CreatedAt",
                value: new DateTime(2026, 8, 10, 9, 49, 4, 76, DateTimeKind.Utc).AddTicks(6537));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                column: "PasswordHash",
                value: "$2a$11$x8.xNoGA3eh7fhpPVdvcyOr3wVgByWSQeL0MuYMPtTgdOxBCd4nrG");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 2,
                column: "PasswordHash",
                value: "$2a$11$x8.xNoGA3eh7fhpPVdvcyOr3wVgByWSQeL0MuYMPtTgdOxBCd4nrG");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 3,
                column: "PasswordHash",
                value: "$2a$11$x8.xNoGA3eh7fhpPVdvcyOr3wVgByWSQeL0MuYMPtTgdOxBCd4nrG");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 4,
                column: "PasswordHash",
                value: "$2a$11$x8.xNoGA3eh7fhpPVdvcyOr3wVgByWSQeL0MuYMPtTgdOxBCd4nrG");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<int>(
                name: "BookingId",
                table: "Internal_Tasks",
                type: "int",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "int",
                oldNullable: true);

            migrationBuilder.UpdateData(
                table: "Booking",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "EndTime", "PaymentDeadline", "StartTime" },
                values: new object[] { new DateTime(2026, 8, 4, 1, 39, 39, 46, DateTimeKind.Utc).AddTicks(8700), new DateTime(2026, 8, 5, 3, 39, 39, 46, DateTimeKind.Utc).AddTicks(7824), new DateTime(2026, 8, 4, 1, 49, 39, 46, DateTimeKind.Utc).AddTicks(8515), new DateTime(2026, 8, 5, 1, 39, 39, 46, DateTimeKind.Utc).AddTicks(7603) });

            migrationBuilder.UpdateData(
                table: "Booking",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "CreatedAt", "EndTime", "StartTime" },
                values: new object[] { new DateTime(2026, 8, 4, 1, 39, 39, 46, DateTimeKind.Utc).AddTicks(8827), new DateTime(2026, 8, 6, 5, 39, 39, 46, DateTimeKind.Utc).AddTicks(8826), new DateTime(2026, 8, 6, 1, 39, 39, 46, DateTimeKind.Utc).AddTicks(8825) });

            migrationBuilder.UpdateData(
                table: "Booking",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "CreatedAt", "EndTime", "StartTime" },
                values: new object[] { new DateTime(2026, 8, 4, 1, 39, 39, 46, DateTimeKind.Utc).AddTicks(8832), new DateTime(2026, 8, 4, 3, 39, 39, 46, DateTimeKind.Utc).AddTicks(8831), new DateTime(2026, 8, 4, 0, 39, 39, 46, DateTimeKind.Utc).AddTicks(8830) });

            migrationBuilder.UpdateData(
                table: "Internal_Tasks",
                keyColumn: "Id",
                keyValue: 1,
                column: "CreatedAt",
                value: new DateTime(2026, 8, 4, 1, 39, 39, 52, DateTimeKind.Utc).AddTicks(1153));

            migrationBuilder.UpdateData(
                table: "Internal_Tasks",
                keyColumn: "Id",
                keyValue: 2,
                column: "CreatedAt",
                value: new DateTime(2026, 8, 4, 1, 39, 39, 52, DateTimeKind.Utc).AddTicks(1292));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                column: "PasswordHash",
                value: "$2a$11$OCMpUcmBqIuKhkAJN6JDU.3tUGu9GS5lB4mPLw.hDi/WXgHGtXzWy");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 2,
                column: "PasswordHash",
                value: "$2a$11$OCMpUcmBqIuKhkAJN6JDU.3tUGu9GS5lB4mPLw.hDi/WXgHGtXzWy");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 3,
                column: "PasswordHash",
                value: "$2a$11$OCMpUcmBqIuKhkAJN6JDU.3tUGu9GS5lB4mPLw.hDi/WXgHGtXzWy");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 4,
                column: "PasswordHash",
                value: "$2a$11$OCMpUcmBqIuKhkAJN6JDU.3tUGu9GS5lB4mPLw.hDi/WXgHGtXzWy");
        }
    }
}
