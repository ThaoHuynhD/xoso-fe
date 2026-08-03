import { useEffect, useState } from "react";
import { createOrder, getSoldNumbers } from "../apis/orders";

export default function LotteryForm() {

    const [selectedNumbers, setSelectedNumbers] = useState([]);
    const [soldNumbers, setSoldNumbers] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState("bank_transfer");
    const [showAvailableOnly, setShowAvailableOnly] = useState(false);

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [proofImage, setProofImage] = useState(null);
    const [volunteerName, setVolunteerName] = useState("");
    const numbers = Array.from({ length: 500 }, (_, i) => i + 1);

    const displayNumbers =
        showAvailableOnly
            ? numbers.filter((n) => !soldNumbers.includes(n))
            : numbers;

    useEffect(() => {
        async function fetchSoldNumbers() {
            try {
                const res = await getSoldNumbers();

                // Adjust depending on your API response
                setSoldNumbers(res.soldNumbers || res);
            } catch (err) {
                console.error(err);
            }
        }

        fetchSoldNumbers();
    }, []);

    const toggleNumber = (number) => {
        if (soldNumbers.includes(number)) return;

        setSelectedNumbers((prev) =>
            prev.includes(number)
                ? prev.filter((n) => n !== number)
                : [...prev, number]
        );
    };

    const handleSubmit = async () => {
        try {
            const res = await createOrder({
                name,
                phone,
                email,
                numbers: selectedNumbers,
                paymentMethod,
                volunteerName,
                proofImage,
            });
            alert(res.message);
            localStorage.setItem("lookupPhone", phone);
            window.location.reload();
        } catch (err) {
            alert(
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.message
            );
        }
    };

    return (
        <div className="min-h-screen bg-[#F7F0DE] py-10 px-4">
            <div className="max-w-3xl mx-auto">

                {/* Section 1 */}
                <h2 className="font-bold text-red-700 text-lg mb-4">
                    1. Thông tin mạnh thường quân
                </h2>

                <div className="space-y-4">
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tên mạnh thường quân"
                        className="w-full h-14 rounded-xl border border-[#D8C29E] bg-white px-5 outline-none focus:ring-2 focus:ring-red-500"
                    />

                    <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Số điện thoại"
                        className="w-full h-14 rounded-xl border border-[#D8C29E] bg-white px-5 outline-none focus:ring-2 focus:ring-red-500"
                    />

                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        className="w-full h-14 rounded-xl border border-[#D8C29E] bg-white px-5 outline-none focus:ring-2 focus:ring-red-500"
                    />
                </div>

                {/* Section 2 */}
                <div className="mt-10">
                    <h2 className="font-bold text-red-700 text-lg">
                        2. Chọn mã số vé (1 - 500)
                    </h2>

                    <p className="text-gray-600 mt-1 mb-4">
                        Bấm vào số để chọn, có thể chọn nhiều vé.
                    </p>

                    <div className="border rounded-xl bg-white p-3 h-96 overflow-y-auto">
                        <div className="grid grid-cols-10 gap-2">
                            {numbers.map((number) => {
                                const isSold = soldNumbers.includes(number);
                                const isSelected = selectedNumbers.includes(number);

                                return (
                                    <button
                                        key={number}
                                        type="button"
                                        disabled={isSold}
                                        onClick={() => toggleNumber(number)}
                                        className={`h-12 rounded-lg border transition
                                             ${isSold
                                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                                : isSelected
                                                    ? "bg-red-700 text-white border-red-700"
                                                    : "bg-[#FFF8EB] border-[#D8C29E] hover:bg-red-50"
                                            }`}
                                    >
                                        {number}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>


                {/* Section 3 */}
                <div className="mt-10">
                    <h2 className="font-bold text-red-700 text-lg mb-4">
                        3. Hình thức thanh toán
                    </h2>

                    {/* bank_transfer */}
                    <label className="flex items-center gap-4 border-2 border-red-600 rounded-xl p-5 bg-white cursor-pointer">
                        <input
                            type="radio"
                            checked={paymentMethod === "bank_transfer"}
                            onChange={() => setPaymentMethod("bank_transfer")}
                        />

                        <span className="font-semibold text-lg">
                            Chuyển khoản
                        </span>
                    </label>

                    {paymentMethod === "bank_transfer" && (
                        <div className="mt-4 rounded-xl border bg-white p-6">
                            <p className="text-gray-500 mb-4">
                                Tải lên hình chụp màn hình chuyển khoản.(Chỉ chấp nhận hình PJG, PNG nhỏ hơn 2MB)
                            </p>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setProofImage(e.target.files[0])} />
                        </div>
                    )}

                    {/* Volunteer */}
                    <label className="flex items-center gap-4 border rounded-xl p-5 bg-white mt-5 cursor-pointer">
                        <input
                            type="radio"
                            checked={paymentMethod === "volunteer"}
                            onChange={() => setPaymentMethod("volunteer")}
                        />

                        <span className="font-semibold text-lg">
                            Qua tình nguyện viên
                        </span>
                    </label>
                    {paymentMethod === "volunteer" && (
                        <div className="mt-4 rounded-xl border bg-white p-6">
                            <label className="block text-gray-600 mb-2 font-medium">
                                Tên tình nguyện viên
                            </label>

                            <input
                                type="text"
                                value={volunteerName}
                                onChange={(e) => setVolunteerName(e.target.value)}
                                placeholder="Nhập tên tình nguyện viên"
                                className="w-full h-12 rounded-lg border border-[#D8C29E] px-4 outline-none focus:ring-2 focus:ring-red-500"
                            />
                        </div>
                    )}
                </div>

                <button
                    onClick={handleSubmit}
                    type="button"
                    className="mt-10 w-full h-14 rounded-xl bg-red-700 text-white text-xl font-semibold hover:bg-red-800 transition"
                >
                    Đăng ký mua vé
                </button>
            </div>
        </div>
    );
}