import {
  useEffect,
  useRef,
  useState,
} from 'react';

type Breakpoint = {
  minWidth: number
  columns: number
}

// Debounce helper
function debounce<T extends (...args: any[]) => void>(fn: T, delay: number): T {
  let timeout: ReturnType<typeof setTimeout>
  return function (...args: any[]) {
    clearTimeout(timeout)
    timeout = setTimeout(() => fn(...args), delay)
  } as T
}

export function useItemsForRows(
  breakpoints: Breakpoint[],
  rows: number,
  debounceDelay = 150
) {
  const [itemCount, setItemCount] = useState(0)
  const lastColumns = useRef<number | null>(null)

  useEffect(() => {
    const sorted = [...breakpoints].sort((a, b) => a.minWidth - b.minWidth)

    const calculate = () => {
      const width = window.innerWidth
      const columns = sorted.reduce((acc, bp) => {
        return width >= bp.minWidth ? bp.columns : acc
      }, sorted[0].columns)

      if (columns !== lastColumns.current) {
        lastColumns.current = columns
        setItemCount(columns * rows)
      }
    }

    const debouncedCalculate = debounce(calculate, debounceDelay)

    calculate() // initial run
    window.addEventListener('resize', debouncedCalculate)

    return () => {
      window.removeEventListener('resize', debouncedCalculate)
    }
  }, [breakpoints, rows, debounceDelay])

  return itemCount
}
