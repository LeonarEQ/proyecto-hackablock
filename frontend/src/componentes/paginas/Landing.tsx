// src/componentes/paginas/Landing.tsx
import React, { useEffect, useState, Fragment } from 'react';
import api from '../config/axios';
import { Link } from 'react-router-dom';

import CursoLanding from '../cursos/CursoLanding';
import TutorLanding from '../tutores/TutorLanding';

import Blockchain12 from '../../images/Blockchain12-01.png';
import backbanner from '../../images/backbanner.jpeg';
import logouan from '../../images/logouan.png';
import logoue from '../../images/logoue.png';
import logouoc from '../../images/logouoc.png';
import logousc from '../../images/logousc.png';

import './Landing.css';
import { Course, Teacher } from '../../types';

const Landing: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [coursesRes, teachersRes] = await Promise.all([
          api.get<Course[]>('/api/courses/'),
          api.get<Teacher[]>('/api/teachers'),
        ]);

        setCourses(coursesRes.data.sort((a, b) => b.valoracion - a.valoracion));
        setTeachers(teachersRes.data.sort((a, b) => b.id - a.id));
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    fetchData();
    window.scrollTo(0, 0);
  }, []);

  return (
    <Fragment>
      <div className="landing-container">
        {/* Banner */}
        <div className="banner-container">
          <div className="banner-gradient"></div>
          <div className="banner-info">
            <h1>¡Aprende Blockchain!</h1>
          </div>
          <img src={backbanner} alt="Banner" />
        </div>

        {/* Intro */}
        <div className="horizontal-section">
          <div className="intro-text">
            <p>
              La demanda de profesionales en blockchain está en pleno auge y crece a tasas superiores al 60 % anual, con miles de empresas buscando talento especializado.
            </p>
            <p>
              Los salarios son altamente competitivos: un desarrollador blockchain puede ganar entre 121 000 y 187 000 dólares al año, consolidando esta tecnología como una de las áreas con mayor proyección laboral del mundo digital.
            </p>
          </div>
          <div className="intro-image">
            <img src={Blockchain12} className="image-blockchain" alt="Blockchain Icon" />
          </div>
        </div>

        {/* Quote */}
        <div className="quote-banner">
          <div className="quote-text">
            "Blockchain es el desafío financiero de nuestro tiempo.<br />
            Va a cambiar la forma en que opera nuestro mundo."
            <div className="quote-author">Lythe Masters</div>
          </div>
        </div>

        {/* Courses */}
        <div className="courses-section">
          <p className="section-title">TOP CURSOS</p>
          <ul className="courses-list">
            {courses.slice(0, 6).map((course) => (
              <CursoLanding key={course.id} curso={course} />
            ))}
          </ul>
          <Link to="/cursos">
            <button className="btn-primary">VER CURSOS</button>
          </Link>
        </div>

        {/* Stats */}
        <div className="stats-banner">
          <div className="stat-item">
            <strong>350</strong>
            <p>Estudiantes</p>
          </div>
          <div className="stat-item">
            <strong>25</strong>
            <p>Cursos</p>
          </div>
          <div className="stat-item">
            <strong>12</strong>
            <p>Tutores</p>
          </div>
        </div>

        {/* Teachers */}
        <div className="teachers-section">
          <p className="section-title">TOP TUTORES</p>
          <ul className="teachers-list">
            {teachers.slice(0, 3).map((teacher) => (
              <TutorLanding key={teacher.id} tutor={teacher} />
            ))}
          </ul>
          <Link to="/tutores">
            <button className="btn-primary">VER TUTORES</button>
          </Link>
        </div>

        {/* Partners */}
        <div className="partners-banner">
          <p className="section-subtitle">CONFÍAN EN NOSOTROS</p>
          <div className="partners-logos">
            <img src={logouan} className="partner-logo" alt="UAN" />
            <img src={logoue} className="partner-logo" alt="UE" />
            <img src={logouoc} className="partner-logo" alt="UOC" />
            <img src={logousc} className="partner-logo" alt="USC" />
          </div>
        </div>

        {/* Testimonial */}
        <div className="testimonial-section">
          <i className="fas fa-quote-left"></i>
          <p>
            Los cursos son muy didácticos y tienen mucho valor agregado en sus contenidos. Los tutores son profesionales y siempre te dan buenos consejos.
          </p>
          <div className="testimonial-author">
            <strong>Alejandra</strong>
            <p>Empresaria</p>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default Landing;
