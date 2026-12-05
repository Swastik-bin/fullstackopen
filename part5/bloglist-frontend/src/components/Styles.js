import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const Page = styled.div`
  max-width: 780px;
  margin: 0 auto;
  padding: 1.5rem;
  font-family: system-ui, -apple-system, sans-serif;
`

export const NavBar = styled.nav`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1rem;
  background: #1e293b;
  color: #f8fafc;
  border-radius: 8px;
  margin-bottom: 1.25rem;
`

export const NavLink = styled(Link)`
  color: #f8fafc;
  text-decoration: none;
  font-weight: 500;
  &:hover {
    text-decoration: underline;
  }
`

export const Button = styled.button`
  background: ${(props) => (props.$danger ? '#dc2626' : '#2563eb')};
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 0.45rem 0.9rem;
  cursor: pointer;
  font-size: 0.9rem;
  &:hover {
    opacity: 0.9;
  }
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 400px;
  padding: 1.25rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #f8fafc;
`

export const Input = styled.input`
  padding: 0.45rem 0.6rem;
  border: 1px solid #94a3b8;
  border-radius: 4px;
  width: 100%;
  box-sizing: border-box;
`

export const Card = styled.div`
  padding: 1.25rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #ffffff;
  margin-bottom: 0.75rem;
`

export const Alert = styled.div`
  padding: 0.75rem 1rem;
  border-radius: 6px;
  margin-bottom: 1rem;
  font-weight: 500;
  color: ${(props) => (props.$type === 'error' ? '#991b1b' : '#166534')};
  background: ${(props) => (props.$type === 'error' ? '#fee2e2' : '#dcfce7')};
  border: 1px solid ${(props) => (props.$type === 'error' ? '#f87171' : '#4ade80')};
`
