import { format, parse, isValid } from 'date-fns';

export function formatToAmPm(time: string): string {
    if (!time) return '';

    const cleaned = time.replace(/\s?(AM|PM|am|pm)$/g, '');
    let parsed = parse(cleaned, 'HH:mm', new Date());
    if (!isValid(parsed)) {
        parsed = parse(cleaned, 'HH:mm:ss', new Date());
    }
    if (!isValid(parsed)) {
        parsed = parse(time, 'h:mm a', new Date());
    }
    if (!isValid(parsed)) {
        throw new Error(`Invalid time format: ${time}`);
    }

    return format(parsed, 'h:mm a');
}
