import summaryService from "../services/summary-service.js";

const getSummary = async (req, res, next) => {
    try {
        const result = await summaryService.getSummary();
        res.status(200).json({
            data:result
        });
    } catch (e) {
        next(e);
    }
};

export default {
    getSummary
};
