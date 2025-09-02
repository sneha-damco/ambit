
export const extractTime = (dateString: string) => {
  const inputDate = new Date(dateString);
  const now = new Date();

  // Remove time parts to compare only date
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const inputDay = new Date(inputDate.getFullYear(), inputDate.getMonth(), inputDate.getDate());

  const diffInDays = Math.floor((today.getTime() - inputDay.getTime()) / (1000 * 60 * 60 * 24));

  // Format time
  let hours = inputDate.getHours();
  let minutes = inputDate.getMinutes();
  let period = 'AM';

  if (hours >= 12) {
    period = 'PM';
    if (hours > 12) hours -= 12;
  }
  if (hours === 0) hours = 12;

  const formattedTime = `${hours}:${minutes < 10 ? '0' + minutes : minutes} ${period}`;

  if (diffInDays === 0) {
    return `Today - ${formattedTime}`;
  } else if (diffInDays === 1) {
    return `Yesterday - ${formattedTime}`;
  } else {
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December',
    ];
    const month = monthNames[inputDate.getMonth()];
    const day = inputDate.getDate();
    const year = inputDate.getFullYear();
    return `${month} ${day}, ${year} - ${formattedTime}`;
  }
};

export const extractTimeUTC = (dateString: string) => {
  if (!dateString) return 'Invalid date';

  const inputDate = new Date(dateString); // UTC time

  // Convert to local time parts
  const localDate = new Date(inputDate.toLocaleString('en-US', { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone }));

  const now = new Date();

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const inputDay = new Date(localDate.getFullYear(), localDate.getMonth(), localDate.getDate());

  const diffInDays = Math.floor((today.getTime() - inputDay.getTime()) / (1000 * 60 * 60 * 24));

  // Format local time
  let hours = localDate.getHours();
  let minutes = localDate.getMinutes();
  let period = 'AM';

  if (hours >= 12) {
    period = 'PM';
    if (hours > 12) hours -= 12;
  }
  if (hours === 0) hours = 12;

  const formattedTime = `${hours}:${minutes < 10 ? '0' + minutes : minutes} ${period}`;

  if (diffInDays === 0) {
    return `Today - ${formattedTime}`;
  } else if (diffInDays === 1) {
    return `Yesterday - ${formattedTime}`;
  } else {
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December',
    ];
    const month = monthNames[localDate.getMonth()];
    const day = localDate.getDate();
    const year = localDate.getFullYear();
    return `${month} ${day}, ${year} - ${formattedTime}`;
  }
};

export const parseCustomDateFormat = (dateString: string) => {
  // Parse date in format "Fri, May 16 2025, 12:45:41 PM"
  const regex = /^(\w+),\s+(\w+)\s+(\d+)\s+(\d{4}),\s+(\d{1,2}):(\d{2}):(\d{2})\s+(AM|PM)$/;
  const match = dateString.match(regex);
  
  if (!match) {
    // If it doesn't match the expected format, try to parse as regular date
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return null;
    }
    return date;
  }

  const [, dayName, monthName, day, year, hour, minute, second, period] = match;
  
  // Convert month name to month number (0-11)
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const monthIndex = monthNames.findIndex(name => name === monthName);
  
  if (monthIndex === -1) return null;
  
  // Convert 12-hour format to 24-hour format
  let hour24 = parseInt(hour);
  if (period === 'PM' && hour24 !== 12) {
    hour24 += 12;
  } else if (period === 'AM' && hour24 === 12) {
    hour24 = 0;
  }
  
  // Create Date object
  const date = new Date(
    parseInt(year),
    monthIndex,
    parseInt(day),
    hour24,
    parseInt(minute),
    parseInt(second)
  );
  
  return date;
};

export const sortByCustomDateFormat = (a: any, b: any, sortOrder: 'asc' | 'desc' = 'asc') => {
  const aDate = parseCustomDateFormat(a);
  const bDate = parseCustomDateFormat(b);
  
  if (!aDate || !bDate) {
    // If either date is invalid, maintain original order
    return 0;
  }
  
  const comparison = aDate.getTime() - bDate.getTime();
  return sortOrder === 'asc' ? comparison : -comparison;
};

export const formatToCustomDateString = (date: Date) => {
  // Check if date is valid
  if (isNaN(date.getTime())) {
    return 'Invalid date';
  }
  
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const dayName = dayNames[date.getDay()];
  const monthName = monthNames[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();
  
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const period = hours >= 12 ? 'PM' : 'AM';
  
  if (hours > 12) hours -= 12;
  if (hours === 0) hours = 12;
  
  return `${dayName}, ${monthName} ${day} ${year}, ${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${period}`;
};


