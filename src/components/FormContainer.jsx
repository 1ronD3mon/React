import LoginForm from './LoginForm';
import SignUpForm from './SignUpForm';

export default function FormContainer() {
  return (
    <div style={{ display: 'flex', gap: '50px', padding: '50px', justifyContent: 'center' }}>
      <LoginForm />
      <SignUpForm />
    </div>
  );
}