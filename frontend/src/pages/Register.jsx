import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('customer'); // Default role
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:3000/api/auth/register', { email, password, role });
            navigate('/login', { replace: true });
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
        }
    };

    return (
        <div className="flex items-center justify-center h-screen" style={{ background: 'linear-gradient(135deg, #1a2332 0%, #243447 100%)' }}>
            <form onSubmit={handleSubmit} className="p-8 rounded-xl shadow-2xl w-full max-w-md" style={{ 
                background: '#2d4257',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 0 15px rgba(37, 99, 235, 0.2)'
            }}>
                <div className="text-center mb-6">
                    <h2 className="text-3xl font-bold mb-2" style={{ color: '#ffffff' }}>Create Account</h2>
                    <p className="text-sm" style={{ color: '#cbd5e1' }}>Join Swift Logistics</p>
                </div>
                {error && (
                    <div className="mb-4 p-3 rounded-lg" style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
                        <p className="text-sm" style={{ color: '#ef4444' }}>{error}</p>
                    </div>
                )}
                <div className="mb-4">
                    <input
                        className="w-full p-3 rounded-lg transition-all"
                        style={{
                            background: '#243447',
                            border: '1px solid rgba(59, 130, 246, 0.2)',
                            color: '#ffffff'
                        }}
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={(e) => {
                            e.target.style.borderColor = '#2563eb';
                            e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1), 0 0 15px rgba(37, 99, 235, 0.2)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(59, 130, 246, 0.2)';
                            e.target.style.boxShadow = 'none';
                        }}
                        required
                    />
                </div>
                <div className="mb-4">
                    <input
                        className="w-full p-3 rounded-lg transition-all"
                        style={{
                            background: '#243447',
                            border: '1px solid rgba(59, 130, 246, 0.2)',
                            color: '#ffffff'
                        }}
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onFocus={(e) => {
                            e.target.style.borderColor = '#2563eb';
                            e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1), 0 0 15px rgba(37, 99, 235, 0.2)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(59, 130, 246, 0.2)';
                            e.target.style.boxShadow = 'none';
                        }}
                        required
                    />
                </div>
                <div className="mb-6">
                    <select
                        className="w-full p-3 rounded-lg transition-all"
                        style={{
                            background: '#243447',
                            border: '1px solid rgba(59, 130, 246, 0.2)',
                            color: '#ffffff'
                        }}
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        onFocus={(e) => {
                            e.target.style.borderColor = '#2563eb';
                            e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1), 0 0 15px rgba(37, 99, 235, 0.2)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(59, 130, 246, 0.2)';
                            e.target.style.boxShadow = 'none';
                        }}
                    >
                        <option value="customer" style={{ background: '#243447', color: '#ffffff' }}>Customer</option>
                        <option value="driver" style={{ background: '#243447', color: '#ffffff' }}>Driver</option>
                        <option value="operator" style={{ background: '#243447', color: '#ffffff' }}>Operator</option>
                    </select>
                </div>
                <button 
                    type="submit" 
                    className="w-full p-3 rounded-lg font-semibold text-white transition-all"
                    style={{
                        background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 0 15px rgba(16, 185, 129, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 0 20px rgba(16, 185, 129, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 0 15px rgba(16, 185, 129, 0.3)';
                    }}
                >
                    Register
                </button>
                <p className="mt-4 text-sm text-center">
                    <span style={{ color: '#cbd5e1' }}>Already have an account? </span>
                    <Link to="/login" className="font-semibold hover:underline" style={{ color: '#60a5fa' }}>Login</Link>
                </p>
            </form>
        </div>
    );
};

export default Register;
