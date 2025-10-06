# Zod and ESLint Implementation

This branch adds data validation and code quality tools to the Sports Database API.

### **Zod - Data Validation**

Zod validates incoming request data to ensure it matches expected formats before reaching the database.

**Player Schema:**
```javascript
const playerSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1).max(100),
  join_date: z.string().date(),
});
```

**Applied to:**
- `POST /players` - Creates new players with validated data

**How it works:**
```javascript
try {
  const validatedData = playerSchema.parse(req.body);
  // Only valid data reaches this point
} catch (err) {
  if (err instanceof z.ZodError) {
    return res.status(400).json({ 
      error: "Validation failed", 
      details: err.errors 
    });
  }
}
```

**Example validation:**
- Valid: `"join_date": "2025-10-06"` ✓
- Invalid: `"join_date": "2025/10/06"` ✗ (returns validation error)

### **ESLint - Code Quality**

ESLint checks code for common mistakes and enforces consistent style.

**Configuration (eslint.config.js):**
- ES2022 syntax support
- Node.js environment
- Warns about unused variables
- Catches undefined variables

**Run linting:**
```bash
npm run lint
```

## **Testing Validation**

Test with invalid data in Insomnia:

```json
{
  "id": "not-a-number",
  "name": "",
  "join_date": "invalid-date"
}
```

Expected response:
```json
{
  "error": "Validation failed",
  "details": [...]
}
```