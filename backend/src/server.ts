import express from 'express';
import cors from 'cors';
import { errorHandler } from './middleware/errorHandler';
import salesRoutes from './routes/sales.routes';
import deliveriesRoutes from './routes/deliveries.routes';
import criticalIssuesRoutes from './routes/criticalIssues.routes';
import applicationIssueRoutes from './routes/applicationIssue.routes';
import weeklyEventsRoutes from './routes/weeklyEvents.routes';
import posIssuesRoutes from './routes/posIssues.routes';
import performanceRoutes from './routes/performance.routes';
import positiveFeedbackRoutes from './routes/positiveFeedback.routes';
import responseTimeRoutes from './routes/responseTime.routes';
import promotionsRoutes from './routes/promotions.routes';
import ticketStatusRoutes from './routes/ticketStatus.routes';
import configurationRoutes from './routes/configuration.routes';
import calendarRoutes from './routes/calendar.routes';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/sales', salesRoutes);
app.use('/api/deliveries', deliveriesRoutes);
app.use('/api/criticalIssues', criticalIssuesRoutes);
app.use('/api/applicationissue', applicationIssueRoutes);
app.use('/api/weeklyEvents', weeklyEventsRoutes);
app.use('/api/posIssues', posIssuesRoutes);
app.use('/api/performance', performanceRoutes);
app.use('/api/positiveFeedback', positiveFeedbackRoutes);
app.use('/api/responseTime', responseTimeRoutes);
app.use('/api/promotions', promotionsRoutes);
app.use('/api/ticketStatus', ticketStatusRoutes);
app.use('/api/configuration', configurationRoutes);
app.use('/api/calendar', calendarRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Error handling
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

