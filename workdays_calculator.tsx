import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WorkdaysCalculator = () => {
  const [startDate, setStartDate] = useState(new Date(2025, 11, 24)); // 24.12.2025
  const [endDate, setEndDate] = useState(new Date(2026, 0, 12)); // 12.01.2026
  const [region, setRegion] = useState('rf');
  const [startCalendarMonth, setStartCalendarMonth] = useState(new Date(2025, 11));
  const [endCalendarMonth, setEndCalendarMonth] = useState(new Date(2026, 0));

  // Праздники РФ на 2025-2026 годы
  const rfHolidays = [
    '2025-01-01', '2025-01-02', '2025-01-03', '2025-01-04', '2025-01-05',
    '2025-01-06', '2025-01-07', '2025-01-08', '2025-02-23', '2025-03-08',
    '2025-05-01', '2025-05-09', '2025-06-12', '2025-11-04',
    '2026-01-01', '2026-01-02', '2026-01-03', '2026-01-04', '2026-01-05',
    '2026-01-06', '2026-01-07', '2026-01-08', '2026-02-23', '2026-03-08',
    '2026-05-01', '2026-05-09', '2026-06-12', '2026-11-04'
  ];

  const euHolidays = [
    '2025-01-01', '2025-04-20', '2025-04-21', '2025-05-01', '2025-12-25', '2025-12-26',
    '2026-01-01', '2026-04-05', '2026-04-06', '2026-05-01', '2026-12-25', '2026-12-26'
  ];

  const isHoliday = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    const holidays = region === 'rf' ? rfHolidays : euHolidays;
    return holidays.includes(dateStr);
  };

  const isWeekend = (date) => {
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  const isWorkday = (date) => {
    return !isWeekend(date) && !isHoliday(date);
  };

  const countWorkdays = () => {
    const current = new Date(startDate);
    const last = new Date(endDate);
    let count = 0;
    let totalDays = 0;

    while (current <= last) {
      totalDays++;
      if (isWorkday(current)) {
        count++;
      }
      current.setDate(current.getDate() + 1);
    }

    return { workdays: count, totalDays };
  };

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const isSameDate = (d1, d2) => {
    return d1.toDateString() === d2.toDateString();
  };

  const isDateInRange = (date) => {
    return date >= startDate && date <= endDate;
  };

  const handleDateClick = (day, isStart) => {
    const date = new Date(isStart ? startCalendarMonth : endCalendarMonth);
    date.setDate(day);

    if (isStart) {
      setStartDate(date);
    } else {
      setEndDate(date);
    }
  };

  const renderCalendar = (month, isStart) => {
    const daysInMonth = getDaysInMonth(month);
    const firstDay = getFirstDayOfMonth(month);
    const days = [];

    const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
      'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    const dayNames = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];

    // Пустые клетки в начале
    for (let i = 0; i < firstDay - 1; i++) {
      days.push(null);
    }

    // Дни месяца
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return (
      <div className="w-full">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => isStart ? setStartCalendarMonth(new Date(month.getFullYear(), month.getMonth() - 1))
              : setEndCalendarMonth(new Date(month.getFullYear(), month.getMonth() - 1))}
            className="p-2 hover:bg-gray-200 rounded transition"
          >
            <ChevronLeft size={20} className="text-gray-600" />
          </button>
          <h3 className="text-lg font-semibold text-gray-800">
            {monthNames[month.getMonth()]} {month.getFullYear()}
          </h3>
          <button
            onClick={() => isStart ? setStartCalendarMonth(new Date(month.getFullYear(), month.getMonth() + 1))
              : setEndCalendarMonth(new Date(month.getFullYear(), month.getMonth() + 1))}
            className="p-2 hover:bg-gray-200 rounded transition"
          >
            <ChevronRight size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Day names */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map((day, idx) => (
            <div key={idx} className="h-8 flex items-center justify-center text-xs font-semibold text-gray-500">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="h-10" />;
            }

            const date = new Date(month.getFullYear(), month.getMonth(), day);
            const isSelected = isSameDate(date, isStart ? startDate : endDate);
            const inRange = isDateInRange(date);
            const weekend = isWeekend(date);
            const holiday = isHoliday(date);
            const workday = isWorkday(date);

            return (
              <button
                key={day}
                onClick={() => handleDateClick(day, isStart)}
                className={`h-10 rounded text-sm font-medium transition ${
                  isSelected
                    ? 'bg-cyan-500 text-white font-bold'
                    : inRange
                    ? 'bg-cyan-100 text-gray-800'
                    : weekend || holiday
                    ? 'text-gray-300'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const { workdays, totalDays } = countWorkdays();
  const hours = workdays * 8;
  const minutes = hours * 60;
  const seconds = minutes * 60;

  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header with region selection */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Калькулятор рабочих дней</h1>
          <div className="flex gap-6 mb-8">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                value="rf"
                checked={region === 'rf'}
                onChange={(e) => setRegion(e.target.value)}
                className="w-5 h-5"
              />
              <span className="text-gray-700 font-medium">Россия</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                value="eu"
                checked={region === 'eu'}
                onChange={(e) => setRegion(e.target.value)}
                className="w-5 h-5"
              />
              <span className="text-gray-700 font-medium">Европа</span>
            </label>
          </div>
        </div>

        {/* Main container with three columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left calendar - Start date */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-4 border-cyan-500">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Начальная дата</h2>
            <div className="bg-gray-100 rounded-xl p-3 mb-6 text-center">
              <p className="text-xl font-semibold text-gray-800">{formatDate(startDate)}</p>
            </div>
            {renderCalendar(startCalendarMonth, true)}
          </div>

          {/* Center - Results */}
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Результат</h2>
            <div className="space-y-4 flex-1">
              <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-600 mb-1">Дней</p>
                <p className="text-3xl font-bold text-gray-800">{totalDays}</p>
              </div>
              <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-600 mb-1">Рабочих дней</p>
                <p className="text-3xl font-bold text-cyan-600">{workdays}</p>
              </div>
              <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-600 mb-1">Лет</p>
                <p className="text-3xl font-bold text-gray-800">0</p>
              </div>
              <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-600 mb-1">Месяцев</p>
                <p className="text-3xl font-bold text-gray-800">0</p>
              </div>
              <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-600 mb-1">Часов</p>
                <p className="text-3xl font-bold text-gray-800">{hours}</p>
              </div>
              <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-600 mb-1">Минут</p>
                <p className="text-3xl font-bold text-gray-800">{minutes}</p>
              </div>
              <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-600 mb-1">Секунд</p>
                <p className="text-3xl font-bold text-gray-800">{seconds.toLocaleString('ru-RU')}</p>
              </div>
            </div>
          </div>

          {/* Right calendar - End date */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-4 border-orange-500">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Конечная дата</h2>
            <div className="bg-gray-100 rounded-xl p-3 mb-6 text-center">
              <p className="text-xl font-semibold text-gray-800">{formatDate(endDate)}</p>
            </div>
            {renderCalendar(endCalendarMonth, false)}
          </div>
        </div>

        {/* Footer with legend */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
          <h3 className="font-semibold text-gray-800 mb-4">Примечания:</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Выходные: суббота и воскресенье (отображаются серым)</li>
            <li>• При расчёте используются {region === 'rf' ? 'официальные праздники России' : 'основные праздники Европы'}</li>
            <li>• Рабочий день = 8 часов</li>
            <li>• Голубая рамка - начальная дата, оранжевая - конечная дата</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WorkdaysCalculator;