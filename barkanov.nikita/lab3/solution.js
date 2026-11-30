/**
 * @param {number[]} arr - входной массив чисел
 * @param {number} k - размер скользящего окна
 * @returns {number[]} массив максимумов
 */
export function maxSlidingWindow(arr, k) {
    if (!Array.isArray(arr) || arr.length === 0 || k <= 0) {
        return [];
    }
    if (k === 1) {
        return [...arr];
    }
    if (k > arr.length) {
        return [Math.max(...arr)];
    }

    const result = [];
    const deque = [];

    for (let i = 0; i < arr.length; i++) {
        if (deque.length > 0 && deque[0] < i - k + 1) {
            deque.shift();
        }

        while (deque.length > 0 && arr[deque[deque.length - 1]] < arr[i]) {
            deque.pop();
        }

        deque.push(i);

        if (i >= k - 1) {
            result.push(arr[deque[0]]);
        }
    }

    return result;
}
