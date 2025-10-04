
import './App.css';
import React, { Component } from 'react';
import Navbar from './components/Navbar';
import News from './components/News'; // <-- remove key=""
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

export default class App extends Component {
  render() {
    return (
      <Router>
        <Navbar />
        <Routes>
          <Route  exact path="/" element={<News key="general" pageSize={8} country="" category="General" />} />
          <Route  exact path="/About" element={<News key="general" pageSize={8} country="" category="Robbery" />} />
          <Route  exact path="/Business" element={<News key="business" pageSize={8} country="" category="Business" />} />
          <Route  exact path="/Entertainment" element={<News key="entertainment" pageSize={8} country="" category="Entertainment" />} />
          <Route  exact path="/General" element={<News key="general" pageSize={8} country="" category="General" />} />
          <Route  exact path="/Health" element={<News key="health" pageSize={8} country="" category="Health" />} />
          <Route exact  path="/Science" element={<News key="science" pageSize={8} country="" category="Science" />} />
          <Route exact  path="/Sports" element={<News key="sports" pageSize={8} country="" category="Sports" />} />
          <Route exact  path="/Technology" element={<News key="technology" pageSize={8} country="" category="Technology" />} />
        </Routes>
      </Router>
    );
  }
}
