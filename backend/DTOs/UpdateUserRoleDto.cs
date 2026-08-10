using System.ComponentModel.DataAnnotations;

namespace backend.DTOs
{
    public class UpdateUserRoleDto
    {
        [Required(ErrorMessage = "Vai trò là bắt buộc.")]
        public string Role { get; set; } = string.Empty; // USER, STAFF, ADMIN
    }
}
