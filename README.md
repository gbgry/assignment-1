# Project Planning 
## Ecommerce CMS 
  - Auth module 
    - Login
    - verify account
  - Product 
  - order/cart 

## Project structure Definition
```
  /src 
    /pages  (On every url change, the component that renders)
      /auth  (Feature)
        LoginPage.tsx (/pages/auth/)
          LoginForm.tsx (/components/auth/LoginForm.tsx)
            Input.tsx (/components/ui/form/Input.tsx)
      /product
      /order
      /....
    /components
      /auth
        LoginForm.tsx
          input
        RegisterForm.tsx
          input
        ForgetPasswordForm.tsx
          input
      /header
      /hero
      /kpi
      /courses
      /.....
      /ui
        /links
        /dropdown
        /form
          InputField.tsx
        /table
        /buttons
    /config 
    main.tsx
```

# React Components 
  - every UI that is seen from our web
  - A function that starts with CapitalLetter and returns JSX/TSX


# Requriement
  - monorepo
    - table
    - form
  - CMS 
    - use monorepo
  - Website
    - use monorepo

## Ecommerce 
  - User Auth/
    - pages
  - Catelog
  - Order Service 
  - Inventory 
  - Logistic
  - Finance

# Development/Architecture 
  - Monolithic
    - monorepo
  - Microservice
    - 


# CMS 
  - SDLC (Software development lifecycle)
  - Requirement 
    - Login 
    - Dashborad 
    - Services (panel)
  - Design 
    - Login Screen 
      - Form 
        - input components , buttons, select, radio
    - Dashboard 
      - Grids, cols, 
      - Form 
        - input components , buttons, select, radio


## Atomic Design 
- Login Page
  => '/' => login Form 
    `<form><input />`
- User Register 
  => '/user/register' => Register form 
    `<form><input />`

```jsx
  /src 
    main.tsx
    /config
      Router.tsx
        LoginPage
        RegisterPage
    /pages
      /auth
        LoginPage.tsx
          - import LoginForm
          - import LinkCo
    /components
      /auth
        LoginForm.tsx
          <form>
          <Input> username, password
          <Button>
        RegisterForm.tsx
          <form>
          <Input>
          <Button>
      /ui
        /form
          Input.tsx
            <input>
        /button
          Button.tsx
            <button>
        /links
```


## Web Hook 
  - special functions developed by either react or any third party library 
  - React hooks are builtin hooks 
  - Every hook function starts with `use` keyword
  - hooks are allowed only within component or another hook 
  - `State hook` and `Effect Hook`
### UseState 
  - if you have to store data within component 
  - `const [stateVar, setStateAction] = useState<DataTypeForStateVar>(defaultValueforStateVar)    // import {useState} from "react"`
  - Never manipulate the state when your component is just loaded
  - On every state set/change or manipulation the react component will re-render
### Event Manipulate/ Effect hook 


## Props 
  - any value passed to a child component

### Context, 
  - Declaration (Creation) 
  - Definition  (Development/logic)
  - Consumption (usages)

### Redux 
  - Declaration (Store)
  - Defintion (Reducer)
  - Consumption (Usages/selector/listner)


## Backend (API Server - Application Programming Interface )
  - FE (Website, application, mobile)


## Task 
  a. Create user register form 
  ```json
        {
        "firstName": "Emily",
        "lastName": "Johnson",
        "gender": "female",
        "email": "emily.johnson@x.dummyjson.com",
        "phone": "+81 965-431-3024",
        "username": "emilys",
        "password": "emilyspass",
        "confirmPassword": "emilyspass",
        "birthDate": "1996-5-30",

        "bloodGroup": "O-",
        "address": {
          "address": "626 Main Street",
          "city": "Phoenix",
          "state": "Mississippi",
          "country": "United States"
        },
        "university": "University of Wisconsin--Madison",
        "role": "admin" // or "moderator", or "user"
      }

  // /admin/product/create
      {
        "title": "Essence Mascara Lash Princess",
        "description": "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
        "category": "beauty",
        "price": 9.99,
        "discountPercentage": 7.17,
        "stock": 5,
        "tags": [
          "beauty",
          "mascara"
        ],
        "brand": "Essence",
        "sku": "RCH45Q1A",
        "warrantyInformation": "1 month warranty",
        "shippingInformation": "Ships in 1 month",
        "availabilityStatus": "Low Stock",

        "returnPolicy": "30 days return policy",
        "minimumOrderQuantity": 24,
        "thumbnail": "...",
        "images": ["...", "...", "..."]
      }
  
  ```

## BE / API Integration 
  - `fetch - good for read operation/serer implement`
  - `axios - high scale, multi featured api caller`

## RESTful services 
  - CRUD 
    - `get`,`post`,`put`,`patch`,`delete`

## Task
- Setup a new React Project 
- Implement tailwind, 
- Develop and integrate login page and a dashboard board
- Using context with dummyjson api, implement the auth flow with persisting data