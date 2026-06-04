# Day 12: Forms and React 19 Actions

## Form Handling in React
In standard React web development, we manage user inputs using forms. Historically, this required setting up local state for each input field (controlled inputs) and managing loading, success, and error states manually when submitting.

In **React 19**, form handling is simplified with **Actions** and new hooks: `useActionState` and `useFormStatus`.

---

## Old vs. New Form Submission Standards

| Feature | Old Practice (React 18 & Controlled State) | Modern React 19 Standard (Form Actions) |
| --- | --- | --- |
| **Form Submit** | `<form onSubmit={handleSubmit}>` (Manual async handling) | `<form action={asyncAction}>` (Supports async action functions directly) |
| **Loading State** | `const [loading, setLoading] = useState(false)` | Managed automatically by `useActionState` and transitions |
| **Form Reset** | Requires clearing all state variables manually | Automatically handled or use native HTML resetting |
| **Action State** | Separate state hook variables for error, data, success | Single structured `useActionState` state manager |

---

### React 19 Action Example

The modern way to handle form data and async actions in React 19:

```js
import React, { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { createRoot } from 'react-dom/client'

// Server/Database simulation action
async function signUpUser(prevState, formData) {
  const email = formData.get('email')
  
  if (!email.includes('@')) {
    return { error: 'Invalid email address', success: false }
  }
  
  // Simulate network request latency
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  return { error: null, success: true, message: `Successfully registered: ${email}` }
}

const SignUpForm = () => {
  // useActionState takes: (actionFn, initialState)
  // Returns: [state, formAction, isPending]
  const [state, formAction, isPending] = useActionState(signUpUser, {
    error: null,
    success: false
  })

  return (
    <form action={formAction} style={{ display: 'flex', flexDirection: 'column', width: '300px', gap: '10px' }}>
      <h2>Sign Up</h2>
      <input type="text" name="email" placeholder="Enter your email" required />
      
      {state.error && <p style={{ color: 'red' }}>{state.error}</p>}
      {state.success && <p style={{ color: 'green' }}>{state.message}</p>}
      
      <SubmitButton isPending={isPending} />
    </form>
  )
}

// Submitting button reading form status
const SubmitButton = ({ isPending }) => {
  // Alternatively, useFormStatus() can read pending status of parent form
  const { pending } = useFormStatus()
  
  return (
    <button type="submit" disabled={isPending || pending}>
      {isPending || pending ? 'Signing Up...' : 'Register'}
    </button>
  )
}

const App = () => (
  <div style={{ padding: '20px' }}>
    <SignUpForm />
  </div>

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **Form State Management**: Binding inputs to component state for fully controlled inputs.
> - **React 19 Actions**: Modern form submissions using asynchronous Actions and hooks.
> - **Old vs. New Submission**: Comparing legacy onSubmit handling with current standard form APIs.


)

const rootElement = document.getElementById('root')
const root = createRoot(rootElement)
root.render(<App />)
```

---

## Exercises

## Exercises: Level 1
1. How do React 19 Form Actions differ from the older `onSubmit` event handler?
2. What are the parameters and returned values of `useActionState`?
3. What is the purpose of the `useFormStatus` hook?
4. In what context must `useFormStatus` be used to access the parent form's status?
5. How does React 19 simplify form reset behavior?

## Exercises: Level 2
1. Create a form with fields for Username, Password, and Age.
2. Implement validation inside an async form action (ensure age is greater than 18 and password is at least 6 characters). Display error messages cleanly.

🎉 CONGRATULATIONS ! 🎉

## Exercise Answers

### Level 1 Solutions
1. A controlled input binds its input value to a React state variable, with updates handled via `onChange` event dispatchers.
2. Binds form values to state, making it easy to perform client-side validation and control input formatting.
3. Form values are extracted directly from the DOM using Refs, bypassing React state tracking.
4. Uncontrolled inputs are useful for simple forms with minimal validation or when integrating with non-React libraries.
5. Call `e.preventDefault()` inside the `onSubmit` event handler.

### Level 2 Solutions
1. Controlled Text input component:
   ```jsx
   import { useState } from 'react';
   export default function SingleInput() {
     const [text, setText] = useState('');
     return (
       <input 
         value={text} 
         onChange={(e) => setText(e.target.value)} 
         placeholder="Enter name"
       />
     );
   }
   ```
2. Controlled Form with multiple fields:
   ```jsx
   import { useState } from 'react';
   export default function MultiForm() {
     const [form, setForm] = useState({ username: '', email: '' });
     const handleSubmit = (e) => {
       e.preventDefault();
       console.log('Submitted Payload:', form);
     };
     return (
       <form onSubmit={handleSubmit}>
         <input 
           value={form.username} 
           onChange={(e) => setForm({ ...form, username: e.target.value })}
         />
         <input 
           value={form.email} 
           onChange={(e) => setForm({ ...form, email: e.target.value })}
         />
         <button type="submit">Submit</button>
       </form>
     );
   }
   ```
