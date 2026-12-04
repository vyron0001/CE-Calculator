# Civil Engineering Calculator

A static browser app for civil engineering coursework and quick calculations.

- **Slope** calculates percent grade, angle in degrees, and the rise-to-run ratio from a signed rise and positive horizontal run.
- **Area** calculates rectangle, triangle, and circle areas in square meters.
- **Unit conversion** handles common metric and US customary length, area, and volume units.

## Try it locally

Extract the ZIP and open `index.html` in a browser. The app runs offline with no installation.


```sh
git init -b main
git add .
git commit -m "Civil engineering calculator"
git remote add origin https://github.com/vyron0001/civil-engineering-calculator.git
git push -u origin main
```

## Example calculations

| Tool | Input | Result |
| --- | --- | --- |
| Slope | Rise 10, run 1 | 1,000% grade, about 84.289407°, 10:1 rise to run |
| Rectangle | 10 m × 12 m | 120 m² |
| Triangle | 8 m base, 5 m perpendicular height | 20 m² |
| Circle | 2 m radius | About 12.566371 m² |
| Volume | 1 m³ | 1,000 L |
