const VN_PHONE_REGEX = /^0(3|5|7|8|9)[0-9]{8}$/;

export function validatePhone(phone) {
    const trimmed = phone.trim();

    if (!trimmed) return "Vui lòng nhập số điện thoại.";

    if (!VN_PHONE_REGEX.test(trimmed)) {
        return "Số điện thoại không hợp lệ. Vui lòng nhập đúng định dạng số Việt Nam (VD: 0912345678).";
    }

    return null;
}