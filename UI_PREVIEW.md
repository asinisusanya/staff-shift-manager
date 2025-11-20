# 📱 UI Preview & Navigation Guide

## Application Navigation Map

```
┌─────────────────────────────────────────────────────────┐
│                    STAFF MANAGER APP                     │
│                                                           │
│  Header: Logo + App Name                                │
│  [Staff Manager Icon]  Staff Manager                    │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  Navigation:                                            │
│  [ Dashboard ]  [ Staff ]  [ Shifts ]                  │
│                                                           │
├─────────────────────────────────────────────────────────┤
│                                                           │
│                    MAIN CONTENT AREA                    │
│                  (Changes by page)                      │
│                                                           │
│        Content displays here based on page             │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

---

## Page 1: Dashboard (/)

```
┌─────────────────────────────────────────────────────────┐
│ Dashboard                                               │
│ Welcome to Staff Manager                                │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ 📊 Total     │  │ 📊 Active    │  │ 📅 Weekly    │  │
│  │ Staff        │  │ Staff        │  │ Shifts       │  │
│  │              │  │              │  │              │  │
│  │     30       │  │     28       │  │     84       │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│                                                           │
│  ┌──────────────┐                                        │
│  │ ⚠️  Shift    │                                        │
│  │ Conflicts    │                                        │
│  │              │                                        │
│  │      2       │                                        │
│  └──────────────┘                                        │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Quick Stats                                          │ │
│  ├─────────────────────────────────────────────────────┤ │
│  │ Utilization Rate: 93%                               │ │
│  │ ─────────────────────                               │ │
│  │ Average shifts per staff: 3.0                       │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

---

## Page 2: Staff Management (/staff)

```
┌─────────────────────────────────────────────────────────┐
│ Staff Management                                        │
│ Manage your team members                                │
│                                          [+ Add Staff]  │
├─────────────────────────────────────────────────────────┤
│                                                           │
│ ┌──────────────────────────────────────────────────┐   │
│ │ 🔍 Search by name, department, or role...       │   │
│ └──────────────────────────────────────────────────┘   │
│                                                           │
│  ┌─────────────────┐  ┌─────────────────┐              │
│  │  Alice Johnson  │  │  Bob Smith      │              │
│  │  HR Manager     │  │  Recruiter      │              │
│  │                 │  │                 │              │
│  │ HR Department   │  │ HR Department   │              │
│  │ alice@co.com    │  │ bob@co.com      │              │
│  │ ✅ Active      │  │ ✅ Active      │              │
│  │                 │  │                 │              │
│  │ [Edit] [Delete] │  │ [Edit] [Delete] │              │
│  └─────────────────┘  └─────────────────┘              │
│                                                           │
│  ┌─────────────────┐  ┌─────────────────┐              │
│  │ Carol Davis     │  │ David Wilson    │              │
│  │ HR Specialist   │  │ IT Manager      │              │
│  │                 │  │                 │              │
│  │ HR Department   │  │ IT Department   │              │
│  │ carol@co.com    │  │ david@co.com    │              │
│  │ ✅ Active      │  │ ✅ Active      │              │
│  │                 │  │                 │              │
│  │ [Edit] [Delete] │  │ [Edit] [Delete] │              │
│  └─────────────────┘  └─────────────────┘              │
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Page 1 of 3  [ Previous  1  Next ]               │   │
│  └──────────────────────────────────────────────────┘   │
│                                                           │
└─────────────────────────────────────────────────────────┘

Add Staff Modal:
┌────────────────────────────────────────┐
│ Add New Staff                        [X]│
├────────────────────────────────────────┤
│                                        │
│ Name *                                 │
│ [_____________________________]         │
│                                        │
│ Department *                           │
│ [HR            ▼]                     │
│                                        │
│ Role *                                 │
│ [_____________________________]         │
│                                        │
│ Contact (Email or Phone) *             │
│ [_____________________________]         │
│                                        │
│ Status *                               │
│ [○ Active  ○ Inactive]                │
│                                        │
├────────────────────────────────────────┤
│                                        │
│              [Cancel] [Save]          │
│                                        │
└────────────────────────────────────────┘
```

---

## Page 3: Shift Scheduling (/shifts)

```
┌─────────────────────────────────────────────────────────┐
│ Shift Scheduling                                        │
│ Manage weekly schedules and detect conflicts            │
│                                          [+ Add Shift]  │
├─────────────────────────────────────────────────────────┤
│                                                           │
│ ⚠️  Shift Conflicts Detected                           │
│ • Alice Johnson on Dec 15                              │
│ • Bob Smith on Dec 16                                  │
│ • 1 more conflicts                                      │
│                                                           │
│ ┌─────────────────────────────────────────────────────┐ │
│ │               [ ◀  ]  Week of Dec 15-21  [ ▶  ]    │ │
│ ├─────────────────────────────────────────────────────┤ │
│ │                                                     │ │
│ │      │ Mon 15 │ Tue 16 │ Wed 17 │ Thu 18 │ Fri 19 │ │
│ │      │   15   │   16   │   17   │   18   │   19   │ │
│ ├──────┼────────┼────────┼────────┼────────┼────────┤ │
│ │      │        │        │        │        │        │ │
│ │09:00-│ Alice  │ Bob    │ Carol  │ David  │ Eve    │ │
│ │13:00 │ -      │ -      │ -      │ -      │ -      │ │
│ │      │        │        │        │        │        │ │
│ ├──────┼────────┼────────┼────────┼────────┼────────┤ │
│ │      │        │        │        │        │        │ │
│ │13:00-│ Frank  │ Grace  │ Henry  │ Ivy    │ Jack   │ │
│ │17:00 │ -      │ ⚠️RED  │ -      │ -      │ -      │ │
│ │      │        │        │        │        │        │ │
│ ├──────┼────────┼────────┼────────┼────────┼────────┤ │
│ │      │        │        │        │        │        │ │
│ │17:00-│ Kelly  │ Leo    │ Maria  │ Nathan │ Olivia │ │
│ │21:00 │ ⚠️RED  │ -      │ -      │ -      │ -      │ │
│ │      │        │        │        │        │        │ │
│ └─────────────────────────────────────────────────────┘ │
│                                                           │
└─────────────────────────────────────────────────────────┘

Add Shift Modal:
┌────────────────────────────────────────┐
│ Add New Shift                        [X]│
├────────────────────────────────────────┤
│                                        │
│ Date *                                 │
│ [2024-12-15     ▼]                    │
│                                        │
│ Start Time *                           │
│ [09:00]                               │
│                                        │
│ End Time *                             │
│ [13:00]                               │
│                                        │
│ Staff Member *                         │
│ [Alice Johnson - HR    ▼]             │
│                                        │
├────────────────────────────────────────┤
│                                        │
│              [Cancel] [Add Shift]    │
│                                        │
└────────────────────────────────────────┘

RED = Conflict Detected
GREEN = OK
```

---

## Mobile View (< 768px)

```
┌──────────────────────────┐
│  ☰  Staff Manager     │  │
├──────────────────────────┤
│                          │
│  Dashboard               │
│                          │
│  ┌────────────────────┐  │
│  │ 📊 Total Staff     │  │
│  │        30          │  │
│  └────────────────────┘  │
│                          │
│  ┌────────────────────┐  │
│  │ 📊 Active Staff    │  │
│  │        28          │  │
│  └────────────────────┘  │
│                          │
│  ┌────────────────────┐  │
│  │ 📅 Weekly Shifts   │  │
│  │        84          │  │
│  └────────────────────┘  │
│                          │
│  ┌────────────────────┐  │
│  │ ⚠️  Conflicts      │  │
│  │        2           │  │
│  └────────────────────┘  │
│                          │
└──────────────────────────┘

When ☰ (hamburger) clicked:
┌──────────────────────────┐
│  ✕  Staff Manager     │  │
├──────────────────────────┤
│ Dashboard                │
│ Staff                    │
│ Shifts                   │
└──────────────────────────┘
```

---

## Desktop View (> 1024px)

```
Staff cards display in 3-column grid:

┌─────────────────────────────────────────────────────────────────┐
│ Staff Management | [+ Add Staff]                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────┐ │
│  │  Alice Johnson   │  │  Bob Smith       │  │  Carol Davis │ │
│  │  HR Manager      │  │  Recruiter       │  │  HR Spec.    │ │
│  │                  │  │                  │  │              │ │
│  │  HR Department   │  │  HR Department   │  │  HR Dept.    │ │
│  │  alice@co.com    │  │  bob@co.com      │  │  carol@co... │ │
│  │  ✅ Active      │  │  ✅ Active      │  │  ✅ Active  │ │
│  │                  │  │                  │  │              │ │
│  │ [Edit] [Delete]  │  │ [Edit] [Delete]  │  │ [Ed] [Del]   │ │
│  └──────────────────┘  └──────────────────┘  └──────────────┘ │
│                                                                 │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────┐ │
│  │  David Wilson    │  │  Eve Martinez    │  │  Frank Chen  │ │
│  │  IT Manager      │  │  Developer       │  │  DevOps Eng. │ │
│  │                  │  │                  │  │              │ │
│  │  IT Department   │  │  IT Department   │  │  IT Dept.    │ │
│  │  david@co...     │  │  eve@co...       │  │  frank@co... │ │
│  │  ✅ Active      │  │  ✅ Active      │  │  ✅ Active  │ │
│  │                  │  │                  │  │              │ │
│  │ [Edit] [Delete]  │  │ [Edit] [Delete]  │  │ [Ed] [Del]   │ │
│  └──────────────────┘  └──────────────────┘  └──────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Form Validation Errors

```
┌────────────────────────────────────────┐
│ Add New Staff                        [X]│
├────────────────────────────────────────┤
│                                        │
│ ⚠️  Validation Error                   │
│ • Name is required                     │
│ • Department is required               │
│ • Contact must be valid email/phone   │
│                                        │
│ Name *                                 │
│ [_____________________________]         │
│                                        │
│ Department *                           │
│ [Select a department     ▼]           │
│                                        │
│ Role *                                 │
│ [_____________________________]         │
│                                        │
│ Contact (Email or Phone) *             │
│ [invalid email             ]           │
│                                        │
│ Status *                               │
│ [○ Active  ○ Inactive]                │
│                                        │
├────────────────────────────────────────┤
│              [Cancel] [Save]           │
└────────────────────────────────────────┘
```

---

## Responsive Breakpoints

```
Device Type    Width        Columns      Navigation
────────────────────────────────────────────────────
Mobile         < 768px      1 col        Hamburger
Tablet         768-1024px   2 col        Top Nav
Desktop        > 1024px     3 col        Top Nav
```

---

## Color Scheme

```
Primary:     #3b82f6 (Blue)        - Buttons, Links
Secondary:   #10b981 (Green)       - Active status
Danger:      #ef4444 (Red)         - Delete, Conflicts
Warning:     #f59e0b (Amber)       - Warnings
Success:     #22c55e (Green)       - Badges
Background:  #f9fafb (Gray-50)     - Page background
Surface:     #ffffff (White)       - Cards, Inputs
Text:        #111827 (Gray-900)    - Main text
Muted:       #6b7280 (Gray-500)    - Secondary text
Conflict:    #fca5a5 (Red-200)     - Conflict highlighting
```

---

## Interactive Elements

```
Button Hover States:
  Primary:   Blue → Darker Blue
  Secondary: Gray → Darker Gray
  Danger:    Red → Darker Red

Input Focus States:
  Border:    Gray → Blue
  Shadow:    None → Blue glow (ring)

Card Hover States:
  Shadow:    Normal → Enhanced
  Transform: None → Slightly raised

Modal Interaction:
  ✓ Click outside closes (with escape)
  ✓ X button closes
  ✓ Actions at bottom (Save/Cancel)
```

---

## Data Display Formats

```
Date Format:       Dec 15, 2024
Time Format:       09:00 (24-hour)
Status Format:     ✅ Active or ⚠️ Inactive
Department:        HR, IT, Sales, Finance, etc.
Pagination:        Page 1 of 3
Search Results:    Highlighted text
Conflict Display:  Red card with ⚠️ icon
Icons:             Lucide React (consistent size)
```

---

## Loading & Empty States

```
Loading:
┌──────────────────────────────────────┐
│ Loading...                            │
│ (Spinner animation)                   │
└──────────────────────────────────────┘

Empty State:
┌──────────────────────────────────────┐
│ No staff members found                │
│ (When search returns 0 results)       │
└──────────────────────────────────────┘

No Results:
┌──────────────────────────────────────┐
│ No shifts for this week               │
│ (When calendar is empty)              │
└──────────────────────────────────────┘
```

---

## Accessibility Features

✅ Semantic HTML
✅ ARIA labels where needed
✅ Keyboard navigation (Tab, Enter, Escape)
✅ Focus indicators
✅ Color not only means (icons + text)
✅ Form labels linked to inputs
✅ Error messages clearly indicated
✅ Alt text for icons
✅ Responsive text sizes
✅ Sufficient color contrast

---

This UI Preview shows:
- All three main pages
- Mobile responsive design
- Form validation
- Modal dialogs
- Empty states
- Loading states
- Color scheme
- Interactive elements
