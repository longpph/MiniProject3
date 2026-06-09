const MathUtils = {
    // Định dạng tiền tệ với tham số mặc định là VND
    formatCurrency: (amount, currency = "VND") => {
        if (typeof amount !== 'number') return "0 đ";
        return amount.toLocaleString('vi-VN') + (currency === "VND" ? " đ" : ` ${currency}`);
    },

    // Tính tỷ lệ phần trăm (Tránh bẫy chia cho số 0)
    calculatePercentage: (part, total) => {
        if (!total || total === 0) return 0;
        return ((part / total) * 100).toFixed(1);
    }
};