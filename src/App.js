import React, { Component } from 'react';
import Navbar from './Components/Navbar';
import Profile from './Components/Profile';
import Comments from './Components/Comments';
import Projects from './Components/Projects';
import './Components/style.css';
import './App.css';
import Favorites from './Components/Favorites';
import {BrowserRouter,Routes,Route} from 'react-router-dom';

export default class App extends Component{
    render(){
      return(
        <BrowserRouter>
        <div>
        <Navbar/>
          <Routes>
          <Route path="/" element={<Profile />} />
          <Route path="/comments" element={<Comments />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/favorites" element={<Favorites />} />
          </Routes>
          
        </div>
        </BrowserRouter>
      )
    }
}