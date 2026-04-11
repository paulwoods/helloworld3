import {useState} from 'react'
import './App.css'

function App() {
    const [a, setA] = useState('')
    const [b, setB] = useState('')
    const [result, setResult] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    const isValid = a !== '' && b !== '' && !isNaN(Number(a)) && !isNaN(Number(b))

    async function calculate(op: string) {
        setLoading(true)
        setResult('...')
        try {
            const res = await fetch(
                `${import.meta.env.VITE_API_BASE_URL}/calc/${op}?a=${a}&b=${b}`
            )
            if (!res.ok) { // noinspection ExceptionCaughtLocallyJS
                throw new Error()
            }
            setResult(await res.text())
        } catch {
            setResult('Error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <section id="calculator">
            <h1>Calculator</h1>
            <div className="inputs">
                <input
                    type="number"
                    value={a}
                    onChange={e => setA(e.target.value)}
                    placeholder="a"
                />
                <input
                    type="number"
                    value={b}
                    onChange={e => setB(e.target.value)}
                    placeholder="b"
                />
            </div>
            <div className="operations">
                <button disabled={!isValid || loading} onClick={() => calculate('add')}>Add</button>
                <button disabled={!isValid || loading} onClick={() => calculate('subtract')}>Subtract</button>
                <button disabled={!isValid || loading} onClick={() => calculate('multiply')}>Multiply</button>
                <button disabled={!isValid || loading} onClick={() => calculate('divide')}>Divide</button>
            </div>
            <div className="result">{result ?? '-'}</div>
        </section>
    )
}

export default App
