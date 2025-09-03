import FooterNav from '../components/FooterNav'
import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="content-wrap">
        <div style={{height:320, borderRadius:8, background:'#fafafa', marginBottom:18}}></div>
        <div className="title">Welcome to PopX</div>
        <div className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</div>
        <div className="mt-4">
          <Link to="/create-account" className="btn-primary w-full">Create Account</Link>
          <Link to="/login" className="btn-ghost w-full block mt-3">Already Registered? Login</Link>
        </div>
      </div>
      <FooterNav/>
    </div>
  )
}