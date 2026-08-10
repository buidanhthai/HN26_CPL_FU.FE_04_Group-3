using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace backend.Migrations
{
    /// <inheritdoc />
    public partial class AddCustomerRequests : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // Guard: skip if table was already created outside of EF migrations
            migrationBuilder.Sql(@"
                IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'CustomerRequests')
                BEGIN
                    CREATE TABLE [CustomerRequests] (
                        [Id] int NOT NULL IDENTITY,
                        [UserId] int NOT NULL,
                        [RequestType] nvarchar(50) NOT NULL DEFAULT N'SERVICE',
                        [Title] nvarchar(255) NOT NULL,
                        [Detail] nvarchar(max) NOT NULL,
                        [RoomName] nvarchar(255) NOT NULL,
                        [Status] nvarchar(50) NOT NULL DEFAULT N'Pending',
                        [ResolvedNote] nvarchar(max) NULL,
                        [CreatedAt] datetime2 NOT NULL DEFAULT (CURRENT_TIMESTAMP),
                        CONSTRAINT [PK_CustomerRequests] PRIMARY KEY ([Id]),
                        CONSTRAINT [FK_CustomerRequests_Users_UserId] FOREIGN KEY ([UserId]) REFERENCES [Users] ([Id]) ON DELETE CASCADE
                    );
                    CREATE INDEX [IX_CustomerRequests_UserId] ON [CustomerRequests] ([UserId]);
                END
            ");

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

            // Index is created inside the IF NOT EXISTS block above
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "CustomerRequests");

            migrationBuilder.UpdateData(
                table: "Booking",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "EndTime", "PaymentDeadline", "StartTime" },
                values: new object[] { new DateTime(2026, 7, 29, 4, 6, 0, 789, DateTimeKind.Utc).AddTicks(1294), new DateTime(2026, 7, 30, 6, 6, 0, 789, DateTimeKind.Utc).AddTicks(501), new DateTime(2026, 7, 29, 4, 16, 0, 789, DateTimeKind.Utc).AddTicks(1121), new DateTime(2026, 7, 30, 4, 6, 0, 789, DateTimeKind.Utc).AddTicks(299) });

            migrationBuilder.UpdateData(
                table: "Booking",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "CreatedAt", "EndTime", "StartTime" },
                values: new object[] { new DateTime(2026, 7, 29, 4, 6, 0, 789, DateTimeKind.Utc).AddTicks(1416), new DateTime(2026, 7, 31, 8, 6, 0, 789, DateTimeKind.Utc).AddTicks(1414), new DateTime(2026, 7, 31, 4, 6, 0, 789, DateTimeKind.Utc).AddTicks(1413) });

            migrationBuilder.UpdateData(
                table: "Booking",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "CreatedAt", "EndTime", "StartTime" },
                values: new object[] { new DateTime(2026, 7, 29, 4, 6, 0, 789, DateTimeKind.Utc).AddTicks(1420), new DateTime(2026, 7, 29, 6, 6, 0, 789, DateTimeKind.Utc).AddTicks(1418), new DateTime(2026, 7, 29, 3, 6, 0, 789, DateTimeKind.Utc).AddTicks(1418) });

            migrationBuilder.UpdateData(
                table: "Internal_Tasks",
                keyColumn: "Id",
                keyValue: 1,
                column: "CreatedAt",
                value: new DateTime(2026, 7, 29, 4, 6, 0, 794, DateTimeKind.Utc).AddTicks(1176));

            migrationBuilder.UpdateData(
                table: "Internal_Tasks",
                keyColumn: "Id",
                keyValue: 2,
                column: "CreatedAt",
                value: new DateTime(2026, 7, 29, 4, 6, 0, 794, DateTimeKind.Utc).AddTicks(1324));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                column: "PasswordHash",
                value: "$2a$11$r0Wq3rjd1Es1q2rpbdBAh.EOZCYNZ/Phal/JrzMBKyeOOu3VHVG2m");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 2,
                column: "PasswordHash",
                value: "$2a$11$r0Wq3rjd1Es1q2rpbdBAh.EOZCYNZ/Phal/JrzMBKyeOOu3VHVG2m");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 3,
                column: "PasswordHash",
                value: "$2a$11$r0Wq3rjd1Es1q2rpbdBAh.EOZCYNZ/Phal/JrzMBKyeOOu3VHVG2m");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 4,
                column: "PasswordHash",
                value: "$2a$11$r0Wq3rjd1Es1q2rpbdBAh.EOZCYNZ/Phal/JrzMBKyeOOu3VHVG2m");
        }
    }
}
