import { useState } from 'react';
import type { BmiCategory, BmiResult } from '../types';

function categorize(bmi: number): BmiCategory {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Healthy weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

function BmiCalculator() {
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [result, setResult] = useState<BmiResult | null>(null);
  const [error, setError] = useState<string>('');

  function calculate() {
    const w = Number(weight);
    const h = Number(height) / 100;
    if (!w || !h || w <= 0 || h <= 0) {
      setResult(null);
      setError('Please enter both weight and height.');
      return;
    }
    const value = Math.round((w / (h * h)) * 10) / 10;
    setError('');
    setResult({ value, category: categorize(value) });
  }

  return (
    <section id="bmi" className="tight">
      <h2>Check Your BMI</h2>
      <p className="sub">Know your starting point in 10 seconds</p>
      <div className="bmi">
        <label htmlFor="bmi-weight">Weight (kg)</label>
        <input
          id="bmi-weight"
          type="number"
          min="1"
          placeholder="e.g. 70"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
        <label htmlFor="bmi-height">Height (cm)</label>
        <input
          id="bmi-height"
          type="number"
          min="1"
          placeholder="e.g. 170"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
        <button type="button" className="btn" onClick={calculate}>
          CALCULATE
        </button>
        {error && <div className="bmi-result error">{error}</div>}
        {result && (
          <div className="bmi-result" role="status">
            Your BMI is <strong>{result.value.toFixed(1)}</strong> —{' '}
            {result.category}.
            <span className="bmi-hint">
              Our coaches can build your plan around this.
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

export default BmiCalculator;
