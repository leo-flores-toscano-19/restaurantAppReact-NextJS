import express, { Request, Response } from 'express';

const router = express.Router();

router.get('/getCalendarData', async (req: Request, res: Response) => {
  try {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1; // JavaScript months are 0-indexed

    // Get days in month
    const firstDay = new Date(year, month - 1, 1);
    const lastDay = new Date(year, month, 0);
    const daysInMonth = lastDay.getDate();
    const firstDayOfWeek = firstDay.getDay(); // 0 = Sunday, 6 = Saturday

    const days = [];
    for (let i = 1; i <= daysInMonth; i++) {
      const currentDateObj = new Date(year, month - 1, i);
      const formattedDate = currentDateObj.toISOString().split('T')[0];
      const today = new Date();
      const isToday = 
        currentDateObj.getDate() === today.getDate() &&
        currentDateObj.getMonth() === today.getMonth() &&
        currentDateObj.getFullYear() === today.getFullYear();

      days.push({
        day: i,
        date: formattedDate,
        isToday: isToday,
      });
    }

    // Generate events for the next 15 days from today
    const events = [];
    for (let i = 0; i < 15; i++) {
      const eventDate = new Date(currentDate);
      eventDate.setDate(currentDate.getDate() + i);
      const formattedDate = eventDate.toISOString().split('T')[0];

      const eventTitles = [
        'Flash Sale',
        'Weekend Special',
        'Clearance Event',
        'Holiday Discount',
        'Seasonal Sale',
        'Member Exclusive',
        'Early Bird Special',
        'End of Season',
        'Midnight Madness',
        'Back to School',
      ];

      const eventDescriptions = [
        '25% off on selected items',
        '30% off on selected items',
        '40% off on selected items',
        '20% off on selected items',
        '35% off on selected items',
        '45% off on selected items',
        '15% off on selected items',
        '50% off on selected items',
        '30% off on selected items',
        '25% off on selected items',
      ];

      const titleIndex = i % eventTitles.length;
      events.push({
        date: formattedDate,
        title: eventTitles[titleIndex],
        description: eventDescriptions[titleIndex],
        type: 'promo',
      });
    }

    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December',
    ];

    const calendarData = {
      year: year,
      month: month,
      monthName: monthNames[month - 1],
      days: days,
      firstDayOfMonth: firstDayOfWeek,
      events: events,
    };

    res.json(calendarData);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch calendar data',
      statusCode: 500,
    });
  }
});

export default router;

