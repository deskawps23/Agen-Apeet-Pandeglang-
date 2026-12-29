import { registerCustomer, listStockists, registerStockist, updateStockistStock } from '../controllers/customerStockistController';
import { Router } from 'express';
import { getNearestDepot, getProductsByDepot } from '../controllers/depotController';
import {
  listOrders,
  createOrder,
  updateOrderStatusByCourier,
  getLastOrder,
  assignCourierToOrder,
} from '../controllers/orderController';
import {
  topUpGallonDeposit,
  getGallonDepositBalance,
  getGallonDepositLogs,
} from '../controllers/depositController';
import { getDailyReport, exportDailyReportCsv } from '../controllers/reportController';
import { getActiveCouriers } from '../controllers/courierController';
import { idempotencyMiddleware } from '../middlewares/idempotency';

const router = Router();

router.get('/depots/nearest', getNearestDepot);
router.get('/products', getProductsByDepot);

router.get('/orders', listOrders);
router.get('/orders/last-order', getLastOrder);
router.post('/orders', idempotencyMiddleware, createOrder);
router.patch('/orders/:id/status', updateOrderStatusByCourier);
router.patch('/orders/:id/assign-courier', assignCourierToOrder);

router.get('/couriers', getActiveCouriers);

router.get('/deposits/balance', getGallonDepositBalance);
router.get('/deposits/logs', getGallonDepositLogs);
router.post('/deposits/topup', idempotencyMiddleware, topUpGallonDeposit);

router.get('/reports/daily', getDailyReport);
router.get('/reports/daily/export', exportDailyReportCsv);


router.post('/customers/register', idempotencyMiddleware, registerCustomer);
router.get('/stockists', listStockists);
router.post('/stockists/register', idempotencyMiddleware, registerStockist);
router.patch('/stockists/:id/stock', updateStockistStock);

export default router;
