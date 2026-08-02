import React, { useEffect, useState } from "react";
import { getSoldCount } from "../apis/orders";
import LookupTicket from "../component/lookupticket";
import BuyTicketForm from "../component/buyticketform";

const TOTAL_TICKETS = 500;

function StatBlock({ value, label }) {
    return (
        <div>
            <div className="text-2xl font-extrabold leading-none text-white sm:text-3xl">
                {value}
            </div>
            <div className="mt-1 text-xs text-white/80 sm:text-sm">{label}</div>
        </div>
    );
}

function Header({ remaining, soldCount, loading }) {
    return (
        <div
            className="relative overflow-hidden px-6 py-6 sm:px-8 sm:py-7"
            style={{
                backgroundColor: "#8C1F1B",
                backgroundImage:
                    "repeating-linear-gradient(45deg, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.07) 2px, transparent 2px, transparent 10px)",
            }}
        >
            <p className="text-xs font-semibold tracking-[0.2em] text-white">
                THU YÊU THƯƠNG 2026
            </p>

            <h1 className="mt-1 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                Vé Số Yêu Thương
            </h1>

            <div className="mt-5 flex gap-20 sm:gap-14 text-white">
                <StatBlock value={loading ? "..." : remaining} label="còn lại" />
                <StatBlock value={loading ? "..." : soldCount} label="đã đăng ký" />
                <StatBlock value={TOTAL_TICKETS} label="tổng số vé" />
            </div>
        </div>
    );
}

function TabBar({ activeTab, setActiveTab }) {
    return (
        <div className="flex w-full">
            <button
                type="button"
                onClick={() => setActiveTab("buy")}
                className="flex-1 border-b-[3px] py-4 text-[15px] font-semibold"
                style={{
                    background: activeTab === "buy" ? "#F4ECDA" : "#E3D6B8",
                    borderColor: activeTab === "buy" ? "#8C1F1B" : "transparent",
                    color: activeTab === "buy" ? "#8C1F1B" : "#6b5f47",
                }}
            >
                Mua vé
            </button>

            <button
                type="button"
                onClick={() => setActiveTab("lookup")}
                className="flex-1 border-b-[3px] py-4 text-[15px] font-semibold"
                style={{
                    background: activeTab === "lookup" ? "#F4ECDA" : "#E3D6B8",
                    borderColor: activeTab === "lookup" ? "#8C1F1B" : "transparent",
                    color: activeTab === "lookup" ? "#8C1F1B" : "#6b5f47",
                }}
            >
                Tra cứu vé
            </button>
        </div>
    );
}
export default function TicketHeader() {
    const [soldCount, setSoldCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("buy");
    useEffect(() => {
        const phone = localStorage.getItem("lookupPhone");

        if (phone) {
            setActiveTab("lookup");
        }
    }, []);
    useEffect(() => {
        async function fetchStats() {
            try {
                const res = await getSoldCount();
                setSoldCount(res.soldCount);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        fetchStats();
    }, []);

    return (
        <div className="max-w-5xl mx-auto">
            <Header
                soldCount={soldCount}
                remaining={TOTAL_TICKETS - soldCount}
                loading={loading}
            />

            <TabBar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />
            {activeTab === "buy" && (<BuyTicketForm />)}
            {activeTab === "lookup" && (<LookupTicket />)}
        </div>
    );
}