// controllers/summary-controller.js
import summaryService from "../services/summary-service.js";

class SummaryController {

    async getSummary (req, res, next) {
        try {
            const result = await summaryService.getSummary();
            res.status(200).json(result);
        } catch (e) {
            next(e);
        }
    }
}

export default new SummaryController();
