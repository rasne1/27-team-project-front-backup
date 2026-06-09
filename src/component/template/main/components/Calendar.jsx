import { useMemo, useState } from "react";
import style from "../../css/Dashboard.module.css";

const WEEK_DAYS = ["일", "월", "화", "수", "목", "금", "토"];

const isSameDate = (left, right) =>
  left.getFullYear() === right.getFullYear() &&
  left.getMonth() === right.getMonth() &&
  left.getDate() === right.getDate();

const createCalendarCells = (viewDate, today) => {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();
  const prevLastDate = new Date(year, month, 0).getDate();

  return Array.from({ length: 42 }, (_, index) => {
    const day = index - firstDay + 1;
    const date =
      day < 1
        ? new Date(year, month - 1, prevLastDate + day)
        : day > lastDate
          ? new Date(year, month + 1, day - lastDate)
          : new Date(year, month, day);

    const isCurrentMonth =
      date.getFullYear() === year && date.getMonth() === month;

    return {
      key: `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
      day: date.getDate(),
      dayOfWeek: date.getDay(),
      isCurrentMonth,
      isToday: isCurrentMonth && isSameDate(date, today),
    };
  });
};

const useCalendar = () => {
  const [viewDate, setViewDate] = useState(() => new Date());
  const today = useMemo(() => new Date(), []);

  const cells = useMemo(
    () => createCalendarCells(viewDate, today),
    [viewDate, today],
  );

  const moveMonth = (monthOffset) => {
    setViewDate(
      (prevDate) =>
        new Date(prevDate.getFullYear(), prevDate.getMonth() + monthOffset, 1),
    );
  };

  const goToday = () => {
    setViewDate(new Date());
  };

  return {
    cells,
    monthLabel: `${viewDate.getFullYear()}년 ${viewDate.getMonth() + 1}월`,
    moveMonth,
    goToday,
  };
};

export const Calendar = () => {
  const { cells, monthLabel, moveMonth, goToday } = useCalendar();

  return (
    <div className={`${style.infoSection} ${style.calendarSection}`}>
      <div className={style.calendarTitleRow}>
        <p
          className={`${style.infoSectionTitle} ${style.calendarSectionTitle}`}
        >
          달력
        </p>

        <div className={style.calendarControl}>
          <button
            type="button"
            className={style.calendarNavBtn}
            onClick={() => moveMonth(-1)}
            aria-label="이전 달"
          >
            ‹
          </button>
          <span className={style.calendarMonth}>{monthLabel}</span>
          <button
            type="button"
            className={style.calendarNavBtn}
            onClick={() => moveMonth(1)}
            aria-label="다음 달"
          >
            ›
          </button>
        </div>
        <button
          type="button"
          className={`${style.calendarNavBtn} ${style.calendarTodayBtn}`}
          onClick={goToday}
        >
          오늘
        </button>
      </div>

      <hr className={style.infoSectionDivider} />

      <div className={style.calendarGrid}>
        {WEEK_DAYS.map((day) => (
          <span key={day} className={style.calendarWeekDay}>
            {day}
          </span>
        ))}

        {cells.map((cell) => (
          <span
            key={cell.key}
            className={[
              style.calendarDay,
              !cell.isCurrentMonth ? style.calendarDayMuted : "",
              cell.isToday ? style.calendarDayToday : "",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-current={cell.isToday ? "date" : undefined}
          >
            {cell.day}
          </span>
        ))}
      </div>
    </div>
  );
};
