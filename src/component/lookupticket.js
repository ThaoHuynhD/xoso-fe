import React, { useEffect, useState } from "react";
import { checkPhone, ApiError } from "../apis/orders";
import { validatePhone } from "../validate/inputvalidate";



export default function LookupTicket() {
    const [lookupPhone, setLookupPhone] = useState("");
    const [lookupTouched, setLookupTouched] = useState(false);

    const [lookupLoading, setLookupLoading] = useState(false);
    const [lookupResult, setLookupResult] = useState(null);
    const [lookupApiError, setLookupApiError] = useState(null);


    const lookupError = lookupTouched
        ? validatePhone(lookupPhone)
        : null;
    useEffect(() => {
        const savedPhone = localStorage.getItem("lookupPhone");

        if (!savedPhone) return;

        setLookupPhone(savedPhone);

        // Xóa để lần sau vào trang không tự tra nữa
        localStorage.removeItem("lookupPhone");

        // Gọi API tra cứu
        handleLookup(savedPhone);
    }, []);

    async function handleLookup() {
        setLookupTouched(true);
        setLookupApiError(null);
        setLookupResult(null);

        const phoneError = validatePhone(lookupPhone);

        if (phoneError) return;


        setLookupLoading(true);

        try {
            const res = await checkPhone(lookupPhone.trim());
            setLookupResult(res);

        } catch (err) {
            setLookupApiError(
                err instanceof ApiError
                    ? err.message
                    : "Không thể tra cứu lúc này. Vui lòng thử lại."
            );

        } finally {
            setLookupLoading(false);
        }
    }


    return (
        <div className="px-6 pb-10 pt-6 sm:px-8">

            <p className="text-sm text-neutral-600">
                Nhập số điện thoại đã dùng khi đăng ký để xem mã số vé và tình trạng thanh toán.
            </p>


            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start">

                <div className="flex-1">
                    <input
                        type="text"
                        value={lookupPhone}
                        onChange={(e) => setLookupPhone(e.target.value)}
                        onBlur={() => setLookupTouched(true)}
                        placeholder="Ví dụ: 0912345678"
                        className="w-full rounded-lg border bg-white px-4 py-2.5 text-[15px] text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
                        style={{
                            borderColor: lookupError
                                ? "#D92D20"
                                : "#D4D4D4",
                        }}
                    />


                    {lookupError && (
                        <p
                            className="mt-1 text-sm"
                            style={{
                                color: "#D92D20",
                            }}
                        >
                            {lookupError}
                        </p>
                    )}

                </div>


                <button
                    type="button"
                    onClick={handleLookup}
                    disabled={lookupLoading}
                    className="h-11 shrink-0 rounded-lg px-6 text-[15px] font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60 sm:h-[46px]"
                    style={{
                        background: "#8C1F1B",
                    }}
                >
                    {lookupLoading
                        ? "Đang tra..."
                        : "Tra cứu"}
                </button>

            </div>



            {lookupApiError && (

                <div
                    className="mt-5 rounded-lg border px-4 py-3 text-sm"
                    style={{
                        borderColor: "#F5C6C6",
                        background: "#FDEEEE",
                        color: "#8C1F1B",
                    }}
                >
                    {lookupApiError}
                </div>

            )}



            {
                lookupResult &&
                !lookupResult.found &&
                (

                    <div
                        className="mt-5 rounded-lg border bg-white px-4 py-3 text-sm text-neutral-600"
                        style={{
                            borderColor: "#E5E0D3",
                        }}
                    >
                        {
                            lookupResult.message ||
                            "Số điện thoại chưa mua vé nào."
                        }

                    </div>

                )
            }




            {
                lookupResult?.found && (

                    <div className="mt-5 space-y-3">


                        <p className="text-sm text-neutral-600">
                            Tìm thấy {lookupResult.totalOrders} đơn hàng.
                        </p>



                        {
                            lookupResult.orders.map((order, idx) => (

                                <div
                                    key={idx}
                                    className="rounded-lg border bg-white px-4 py-3"
                                    style={{
                                        borderColor: "#E5E0D3",
                                    }}
                                >

                                    <p className="text-sm text-neutral-500">
                                        {
                                            new Date(
                                                order.createdAt
                                            ).toLocaleString("vi-VN")
                                        }
                                    </p>



                                    <div className="mt-2 flex flex-wrap gap-2">

                                        {
                                            order.numbers.map((n) => (

                                                <span
                                                    key={n}
                                                    className="rounded-md border px-2.5 py-1 font-mono text-sm font-semibold"
                                                    style={{
                                                        background: "#F6E6C4",
                                                        borderColor: "#DCC79C",
                                                        color: "#3a2f1f",
                                                    }}
                                                >
                                                    {
                                                        String(n)
                                                            .padStart(3, "0")
                                                    }
                                                </span>

                                            ))
                                        }

                                    </div>
                                </div>

                            ))
                        }


                    </div>

                )
            }

        </div>
    );
}