import React, { useState } from 'react'
import PageWrapper from '../components/ui/PageWrapper'
import { useNavigate } from 'react-router-dom'
import { Search, GraduationCap, MapPin, Wallet, ArrowRight, BookOpen, Layers } from 'lucide-react'
import { COUNTRIES } from '../constants/countries'

const UNIVERSITIES_DB = [
  // Austria
  { name: 'TU Wien', country: 'Austria', degreeLevel: 'Master', field: 'Computer Science', programs: ['MSc Software Engineering', 'MSc Data Science', 'MSc Logic & Computation'], tuition: '€1,500 / year', living: '€800 - €1,100 / mo', qs: '180', link: 'https://www.tuwien.at' },
  { name: 'University of Vienna', country: 'Austria', degreeLevel: 'Master', field: 'Computer Science', programs: ['MSc Computer Science', 'MSc Data Science', 'MSc Business Administration'], tuition: '€1,500 / year', living: '€900 - €1,200 / mo', qs: '130', link: 'https://www.univie.ac.at' },
  { name: 'TU Graz', country: 'Austria', degreeLevel: 'Master', field: 'Computer Science', programs: ['MSc Computer Science', 'MSc Software Engineering', 'MSc Information Security'], tuition: '€1,500 / year', living: '€700 - €1,000 / mo', qs: '280', link: 'https://www.tugraz.at' },
  { name: 'University of Innsbruck', country: 'Austria', degreeLevel: 'Bachelor', field: 'Computer Science', programs: ['BSc Computer Science', 'BSc Software Engineering'], tuition: '€1,500 / year', living: '€800 - €1,100 / mo', qs: '350', link: 'https://www.uibk.ac.at' },
  { name: 'WU Vienna', country: 'Austria', degreeLevel: 'Master', field: 'Business', programs: ['MSc International Management', 'MSc Strategy & Innovation', 'MSc Quantitative Finance'], tuition: '€1,500 / year', living: '€900 - €1,200 / mo', qs: '340', link: 'https://www.wu.ac.at' },
  { name: 'JKU Linz', country: 'Austria', degreeLevel: 'Master', field: 'Computer Science', programs: ['MSc Artificial Intelligence', 'MSc Computer Science'], tuition: '€1,500 / year', living: '€700 - €1,000 / mo', qs: '360', link: 'https://www.jku.at' },
  
  // Germany
  { name: 'TU Munich', country: 'Germany', degreeLevel: 'Master', field: 'Computer Science', programs: ['MSc Informatics', 'MSc Robotics, Cognition, Intelligence', 'MSc Data Engineering'], tuition: 'Free (Public)', living: '€1,200 - €1,600 / mo', qs: '37', link: 'https://www.tum.de' },
  { name: 'RWTH Aachen', country: 'Germany', degreeLevel: 'Master', field: 'Engineering', programs: ['MSc Computer Science', 'MSc Software Systems Engineering', 'MSc Mechanical Engineering'], tuition: 'Free (Public)', living: '€800 - €1,100 / mo', qs: '106', link: 'https://www.rwth-aachen.de' },
  { name: 'TU Berlin', country: 'Germany', degreeLevel: 'Master', field: 'Computer Science', programs: ['MSc Computer Science', 'MSc Data Science', 'MSc Computer Engineering'], tuition: 'Free (Public)', living: '€1,000 - €1,400 / mo', qs: '147', link: 'https://www.tu.berlin' },
  { name: 'KIT Karlsruhe', country: 'Germany', degreeLevel: 'Bachelor', field: 'Engineering', programs: ['BSc Mechanical Engineering (English)', 'BSc Computer Science'], tuition: '€3,000 / year', living: '€850 - €1,200 / mo', qs: '119', link: 'https://www.kit.edu' },
  { name: 'LMU Munich', country: 'Germany', degreeLevel: 'Master', field: 'Business', programs: ['MSc Management', 'MSc Economics', 'MSc Data Science'], tuition: 'Free (Public)', living: '€1,200 - €1,600 / mo', qs: '59', link: 'https://www.lmu.de' },
  
  // USA
  { name: 'MIT', country: 'United States', degreeLevel: 'Master', field: 'Computer Science', programs: ['MS Computer Science', 'MS Electrical Engineering', 'MS Robotics'], tuition: '$57,000 / year', living: '$1,800 - $2,500 / mo', qs: '1', link: 'https://www.mit.edu' },
  { name: 'Stanford University', country: 'United States', degreeLevel: 'Master', field: 'Computer Science', programs: ['MS Computer Science', 'MS Computational Mathematics', 'MBA Program'], tuition: '$59,000 / year', living: '$2,000 - $2,800 / mo', qs: '5', link: 'https://www.stanford.edu' },
  { name: 'Carnegie Mellon (CMU)', country: 'United States', degreeLevel: 'Master', field: 'Computer Science', programs: ['MS Software Engineering', 'MS Machine Learning', 'MS Cybersecurity'], tuition: '$52,000 / year', living: '$1,500 - $2,200 / mo', qs: '52', link: 'https://www.cmu.edu' },
  { name: 'Georgia Tech', country: 'United States', degreeLevel: 'Bachelor', field: 'Computer Science', programs: ['BS Computer Science', 'BS Computer Engineering'], tuition: '$31,000 / year', living: '$1,200 - $1,800 / mo', qs: '97', link: 'https://www.gatech.edu' },

  // Canada
  { name: 'University of Toronto', country: 'Canada', degreeLevel: 'Master', field: 'Computer Science', programs: ['MSc Computer Science', 'Master of Applied Computing (MAC)'], tuition: 'CAD $42,000 / yr', living: 'CAD $1,800 - $2,500 / mo', qs: '21', link: 'https://www.utoronto.ca' },
  { name: 'University of British Columbia', country: 'Canada', degreeLevel: 'Bachelor', field: 'Business', programs: ['Bachelor of Commerce', 'BSc Computer Science'], tuition: 'CAD $38,000 / yr', living: 'CAD $1,600 - $2,300 / mo', qs: '34', link: 'https://www.ubc.ca' },
  { name: 'University of Waterloo', country: 'Canada', degreeLevel: 'Bachelor', field: 'Computer Science', programs: ['BCS Computer Science (Co-op)', 'BSE Software Engineering'], tuition: 'CAD $35,000 / yr', living: 'CAD $1,200 - $1,800 / mo', qs: '112', link: 'https://uwaterloo.ca' },

  // UK
  { name: 'University of Oxford', country: 'United Kingdom', degreeLevel: 'Master', field: 'Computer Science', programs: ['MSc Advanced Computer Science', 'MSc Mathematical Sciences'], tuition: '£32,000 / year', living: '£1,200 - £1,800 / mo', qs: '3', link: 'https://www.ox.ac.uk' },
  { name: 'University of Cambridge', country: 'United Kingdom', degreeLevel: 'Master', field: 'Computer Science', programs: ['MPhil Advanced Computer Science', 'MPhil Machine Learning'], tuition: '£34,000 / year', living: '£1,200 - £1,800 / mo', qs: '2', link: 'https://www.cam.ac.uk' },
  { name: 'Imperial College London', country: 'United Kingdom', degreeLevel: 'Master', field: 'Engineering', programs: ['MSc Computing', 'MSc Software Engineering'], tuition: '£29,000 / year', living: '£1,400 - £2,000 / mo', qs: '6', link: 'https://www.imperial.ac.uk' },

  // Australia
  { name: 'University of Melbourne', country: 'Australia', degreeLevel: 'Master', field: 'Computer Science', programs: ['Master of Computer Science', 'Master of Data Science'], tuition: 'AUD $37,000 / yr', living: 'AUD $1,800 - $2,500 / mo', qs: '14', link: 'https://www.unimelb.edu.au' },
  { name: 'UNSW Sydney', country: 'Australia', degreeLevel: 'Bachelor', field: 'Computer Science', programs: ['BSc Computer Science', 'Bachelor of Software Engineering'], tuition: 'AUD $34,000 / yr', living: 'AUD $1,600 - $2,300 / mo', qs: '19', link: 'https://www.unsw.edu.au' }
]

export default function UniversitiesPage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('All')
  const [selectedDegree, setSelectedDegree] = useState('All')
  const [selectedField, setSelectedField] = useState('All')

  // Get flag for country name
  const getFlag = (countryName) => {
    const found = COUNTRIES.find(c => c.name.toLowerCase() === countryName.toLowerCase())
    return found ? found.flag : '🌍'
  }

  // Filter logic
  const filteredUnis = UNIVERSITIES_DB.filter(uni => {
    const matchesSearch = uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      uni.programs.some(p => p.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCountry = selectedCountry === 'All' || uni.country === selectedCountry
    const matchesDegree = selectedDegree === 'All' || uni.degreeLevel === selectedDegree
    const matchesField = selectedField === 'All' || uni.field === selectedField

    return matchesSearch && matchesCountry && matchesDegree && matchesField
  })

  return (
    <PageWrapper>
    <div style={{
      background: '#f7f5f0',
      minHeight: '100vh',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      padding: '40px 24px 80px'
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <span style={{
            background: 'var(--gold-faint)',
            color: 'var(--gold)',
            fontSize: '0.72rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            padding: '6px 14px',
            borderRadius: 100,
            border: '1px solid var(--gold-border)',
            display: 'inline-block',
            marginBottom: 16
          }}>University Explorer</span>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            color: 'var(--navy)',
            letterSpacing: '-0.02em',
            margin: '0 0 10px'
          }}>Explore Top Universities</h1>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '1rem',
            maxWidth: 600,
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Filter programs, tuition rates, and living costs. Directly plan your admission checklist with our AI adviser.
          </p>
        </div>

        {/* Filter Card */}
        <div style={{
          background: 'white',
          borderRadius: 20,
          border: '1px solid var(--border-default)',
          boxShadow: 'var(--shadow-sm)',
          padding: 24,
          marginBottom: 32,
          display: 'flex',
          flexDirection: 'column',
          gap: 20
        }}>
          
          {/* Search bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: '#FAFAF8',
            border: '1px solid var(--border-subtle)',
            borderRadius: 12,
            padding: '12px 18px',
            gap: 12
          }}>
            <Search size={18} color="var(--text-tertiary)" />
            <input 
              type="text"
              placeholder="Search by university name or degree..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                width: '100%',
                fontSize: '0.9rem',
                color: 'var(--text-primary)'
              }}
            />
          </div>

          {/* Selector filters */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 16
          }}>
            
            {/* Country Selector */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Country</label>
              <select 
                value={selectedCountry}
                onChange={e => setSelectedCountry(e.target.value)}
                style={{
                  background: '#FAFAF8', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: '10px 14px', fontSize: '0.86rem', outline: 'none', color: 'var(--text-primary)'
                }}
              >
                <option value="All">All Countries</option>
                <option value="Austria">Austria 🇦🇹</option>
                <option value="Germany">Germany 🇩🇪</option>
                <option value="United States">United States 🇺🇸</option>
                <option value="Canada">Canada 🇨🇦</option>
                <option value="United Kingdom">United Kingdom 🇬🇧</option>
                <option value="Australia">Australia 🇦🇺</option>
              </select>
            </div>

            {/* Degree Level Selector */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Degree Level</label>
              <select 
                value={selectedDegree}
                onChange={e => setSelectedDegree(e.target.value)}
                style={{
                  background: '#FAFAF8', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: '10px 14px', fontSize: '0.86rem', outline: 'none', color: 'var(--text-primary)'
                }}
              >
                <option value="All">All Degrees</option>
                <option value="Bachelor">Bachelor Degree</option>
                <option value="Master">Master Degree</option>
              </select>
            </div>

            {/* Field Selector */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Field of Study</label>
              <select 
                value={selectedField}
                onChange={e => setSelectedField(e.target.value)}
                style={{
                  background: '#FAFAF8', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: '10px 14px', fontSize: '0.86rem', outline: 'none', color: 'var(--text-primary)'
                }}
              >
                <option value="All">All Fields</option>
                <option value="Computer Science">Computer Science / IT</option>
                <option value="Engineering">Engineering</option>
                <option value="Business">Business & Finance</option>
              </select>
            </div>

          </div>
        </div>

        {/* Results Counter */}
        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 20 }}>
          Showing <strong>{filteredUnis.length}</strong> universities matching your criteria.
        </p>

        {/* Grid List */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 24
        }}>
          {filteredUnis.map((uni, idx) => (
            <div 
              key={idx}
              className="glass-panel"
              style={{
                background: 'white',
                border: '1px solid var(--border-default)',
                borderRadius: 16,
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                transition: 'transform 0.2s, box-shadow 0.2s'
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
            >
              {/* Header row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontSize: '1.7rem' }}>{getFlag(uni.country)}</span>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.14rem', fontWeight: 800, color: 'var(--navy)' }}>{uni.name}</h3>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>{uni.country}</span>
                  </div>
                </div>
                {uni.qs && (
                  <span style={{
                    fontSize: '0.66rem', fontWeight: 800, color: 'var(--gold)', background: 'var(--gold-faint)', border: '1px solid var(--gold-border)', padding: '2px 8px', borderRadius: 6
                  }}>QS #{uni.qs}</span>
                )}
              </div>

              {/* Programs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Popular Programs</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {uni.programs.map((p, pIdx) => (
                    <div key={pIdx} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <BookOpen size={12} color="var(--primary)" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                background: '#FAFAF8',
                borderRadius: 12,
                padding: 12,
                gap: 8,
                border: '1px solid var(--border-subtle)'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: '0.64rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700 }}>Tuition</span>
                  <strong style={{ fontSize: '0.82rem', color: 'var(--text-primary)' }}>{uni.tuition}</strong>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: '0.64rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 700 }}>Living Cost</span>
                  <strong style={{ fontSize: '0.82rem', color: 'var(--text-primary)' }}>{uni.living}</strong>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
                <a 
                  href={uni.link} 
                  target="_blank" 
                  rel="noreferrer"
                  style={{
                    flex: 1, padding: '10px 0', border: '1px solid var(--border-default)', borderRadius: 10, background: 'transparent', color: 'var(--text-secondary)', fontSize: '0.82rem', fontWeight: 700, textAlign: 'center', textDecoration: 'none', cursor: 'pointer', transition: 'background 0.2s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  Official Site
                </a>
                <button
                  onClick={() => navigate(`/chat?country=${encodeURIComponent(uni.country)}`)}
                  style={{
                    flex: 1.2, padding: '10px 0', border: 'none', borderRadius: 10, background: 'var(--gradient-main)', color: 'white', fontSize: '0.82rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, cursor: 'pointer', transition: 'transform 0.15s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                >
                  <span>Chat Advisor</span>
                  <ArrowRight size={13} />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
    </PageWrapper>
  )
}
