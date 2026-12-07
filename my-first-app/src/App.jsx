import React from 'react'
import CardContainer from './CardContainer'
import ClickEvent from './ClickEvent'
import UseStatePracticeOne from './IncDecCounter'
import UseStatePracticeTwo from './ShowOrHide'
import UseStatePracticeThree from './DelProfile'
import UseStatePracticeFour from './FormFill'
import UseStatePracticeFive from './ToDoList'
import UseEffectPracticeOne from './UseEffectPracticeOne'
import UseEffectPracticeTwo from './UseEffectPracticeTwo'
import UseEffectPracticeThree from './UseEffectPracticeThree'
import UseEffectPracticeFour from './UseEffectPracticeFour'
import UseContext from './UseContext'
import UseReducerExampleOne from './UseReducerExampleOne'
import UseReducerExampleTwo from './UseReducerExampleTwo'
import UseRefExampleOne from './UseRefExampleOne'
import UseRefExampleTwo from './UseRefExampleTwo'
import UseMemoExample from './UseMemoExample'
import UseCallBackExample from './UseCallBackExample'
import CustomHookExampleOne from './CustomHookExampleOne'
import CustomHookExampleTwo from './CustomHookExampleTwo'
import CustomHookExampleThree from './CustomHookExampleThree'
import CustomHookExampleFour from './CustomHookExampleFour'
import { Routes,Route } from 'react-router-dom'
import NavBar from './Nav-Components/NavBar'
import Home from './Nav-Components/Home'
const LazyAbout = React.lazy(() => import('./Nav-Components/About')); 
import Contact from './Nav-Components/Contact'
import Success from './Nav-Components/Success'
import NotFound from './Nav-Components/NotFound'
const Projects = React.lazy(()=>import('./Nav-Components/Projects'))
import FeaturedProjects from './Nav-Components/Sub-Nav-Components/FeaturedProjects'
import NewProjects from './Nav-Components/Sub-Nav-Components/NewProjects'
import UsersData from './UsersData'
import UserData from './Nav-Components/UserData'
import { AuthProvider } from './context/Auth'
import Login from './Login'
import Logout from './Logout'
import PrivateRoute from './PrivateRoute'
import Table from './Fragments/Table'
import ClickCounter from './Higher-Order-Components/ClickCounter'
import OnHoverCounter from './Higher-Order-Components/OnHoverCounter'

const App = () => {

//   • useState: A React Hook that lets a functional component store and update local state (data that changes over time, like age or salary). Updating state triggers a component re-render.
// • useCallback: A React Hook that caches (memoizes) a function definition between renders so that it keeps the exact same memory reference unless one of its specified dependencies changes.
// • React.memo: A Higher-Order Component (HOC) that wraps a child component and tells React to skip re-rendering it if its props have not changed since the last render.
  return (
    <AuthProvider>
   <NavBar />
    <Routes>

    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<React.Suspense fallback="Loading..."><LazyAbout /></React.Suspense>} />
    <Route path='/contact' element={<Contact/>}/>
    <Route path='/success' element={<Success/>}/>
    <Route path='/projects' element={<React.Suspense fallback="Loading..."><Projects /></React.Suspense>}>
        <Route index element={<NewProjects />} />
        <Route path='new-projects' element={<NewProjects />} />
        <Route path='featured-projects' element={<FeaturedProjects />} />
    </Route>
    <Route path='/users' element={<PrivateRoute> <UsersData /></PrivateRoute>}>
      <Route index element={<UsersData />} />
      <Route path="/users/:userId" element={<UserData />} />
    </Route>
    <Route path='/login' element={<Login/>}/>
  
    <Route path='/logout' element={<Logout/>}/>
       
   
   
   <Route path='*' element={<NotFound/>}/>
    
    </Routes>





    <ClickCounter name="When you wrap a component in an HOC, the HOC becomes the outer shell. Any props passed from App.jsx hit the HOC first, so the HOC must forward them down using {...props} for your child component to receive them." />
    <OnHoverCounter />
    
    <UseStatePracticeOne />
    <UseStatePracticeTwo />
    <UseStatePracticeThree />
    <UseStatePracticeFour />
    <UseStatePracticeFive />

    <UseEffectPracticeOne/>
    <UseEffectPracticeTwo/>
    <UseEffectPracticeThree/>
    <UseEffectPracticeFour />


    <UseContext />


    <UseReducerExampleOne/>
    <UseReducerExampleTwo />

    <UseRefExampleOne />
    <UseRefExampleTwo />


    <UseMemoExample />


    <UseCallBackExample />

    <CustomHookExampleOne />
    <CustomHookExampleTwo />
     <CustomHookExampleThree />
     <CustomHookExampleFour />


    <ClickEvent />
    <CardContainer />
    </AuthProvider>
  )
}

export default App