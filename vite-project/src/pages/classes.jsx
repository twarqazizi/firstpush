import React, { useState } from 'react';
import './classes.css';

export default function Classes() {
  const [currentWeek, setCurrentWeek] = useState(1);

  const weeks = [
    {
      week: 1,
      title: 'Introduction to Forex Trading',
      notes: 'Basic concepts of forex markets, currency pairs, and trading terminology.',
      questions: [
        'What is a currency pair?',
        'Explain the difference between major and minor pairs.',
        'What factors influence currency exchange rates?'
      ],
      assignments: 'Read the provided introduction material and write a 500-word summary on why you want to learn forex trading.'
    },
    {
      week: 2,
      title: 'Technical Analysis Fundamentals',
      notes: 'Chart reading, candlestick patterns, support and resistance levels.',
      questions: [
        'What is a candlestick chart?',
        'How do you identify support and resistance?',
        'What is the significance of moving averages?'
      ],
      assignments: 'Analyze 5 different currency pair charts and identify key patterns and levels.'
    },
    {
      week: 3,
      title: 'Price Action Trading',
      notes: 'Understanding market structure, entry and exit signals, risk management.',
      questions: [
        'What is price action trading?',
        'How do you determine market direction?',
        'What risk management techniques should be used?'
      ],
      assignments: 'Practice identifying entry signals on historical charts and document your findings.'
    },
    {
      week: 4,
      title: 'Advanced Strategies and Indicators',
      notes: 'Using technical indicators, combining multiple analysis methods, backtesting.',
      questions: [
        'What are leading vs lagging indicators?',
        'How do you combine different indicators?',
        'Why is backtesting important?'
      ],
      assignments: 'Develop a simple trading strategy using at least 2 indicators and backtest it on historical data.'
    },
    {
      week: 5,
      title: 'Live Trading and Psychology',
      notes: 'Paper trading, emotional control, live market execution, performance review.',
      questions: [
        'What is paper trading?',
        'How do emotions affect trading decisions?',
        'What metrics should you track in your trading journal?'
      ],
      assignments: 'Complete 20 paper trades and maintain a detailed trading journal with analysis.'
    }
  ];

  return (
    <div className="classes-container">
      <header className="classes-header">
        <h1>Forex Trading Academy - Course Curriculum</h1>
        <p>5-Week Intensive Program</p>
      </header>

      <div className="week-navigation">
        {weeks.map(week => (
          <button
            key={week.week}
            className={`week-btn ${currentWeek === week.week ? 'active' : ''}`}
            onClick={() => setCurrentWeek(week.week)}
          >
            Week {week.week}
          </button>
        ))}
      </div>

      <div className="week-content">
        {weeks.filter(week => week.week === currentWeek).map(week => (
          <div key={week.week} className="week-card">
            <h2>{week.title}</h2>

            <div className="content-section">
              <h3>📚 Notes</h3>
              <p>{week.notes}</p>
            </div>

            <div className="content-section">
              <h3>❓ Questions</h3>
              <ul>
                {week.questions.map((question, index) => (
                  <li key={index}>{question}</li>
                ))}
              </ul>
            </div>

            <div className="content-section">
              <h3>📝 Assignment</h3>
              <p>{week.assignments}</p>
              <button className="submit-btn">Submit Assignment</button>
            </div>
          </div>
        ))}
      </div>

      <footer className="classes-footer">
        <p>Complete all assignments to progress to the next week. Contact your mentor for support.</p>
      </footer>
    </div>
  );
}
