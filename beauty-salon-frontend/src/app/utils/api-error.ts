import { HttpErrorResponse } from '@angular/common/http';

export function errorText(error: HttpErrorResponse): string {
    if (error.status === 0 || error.status === 502 || error.status === 504)
        return 'Нет связи с сервером. Проверьте запуск backend на порту 5211.';
    if (error.status === 401)
        return 'Неверный email или пароль либо истекла сессия.';
    if (error.status === 403)
        return 'У вашей роли нет доступа к этой операции.';
    const messages: Record<string, string> = {
        'User already exists.': 'Пользователь с таким email уже существует.',
        'The appointment date must be in the future.': 'Дата записи должна быть в будущем.',
        'The employee already has an appointment at this time.': 'Мастер уже занят в выбранное время.',
        'The client already has an appointment at this time.': 'У клиента уже есть запись в это время.',
        'An appointment cannot be completed before its end time.': 'Нельзя завершить запись до окончания услуги.'
    };
    if (typeof error.error === 'string' && error.error.trim())
        return messages[error.error.trim()] || error.error;
    if (error.error?.errors)
        return Object.values(error.error.errors).flat().join(' ');
    return error.error?.detail || error.error?.title || `Ошибка сервера (${error.status}).`;
}
