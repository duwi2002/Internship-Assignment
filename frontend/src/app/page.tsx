import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import { GoogleIcon, AppleIcon } from "@/components/SocialIcons";
import { User } from "lucide-react";

export default function Home() {
  return (
    <main className="iphone-container">
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
        <Image 
          src="/illustration.png" 
          alt="Coaching Illustration" 
          width={280} 
          height={280} 
          priority
        />
      </div>

      <h1>Private Coaching</h1>
      <p>Add one-on-one, confidential sessions for only $35 per session</p>

      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '16px' }}>
        <div style={{ width: '60px', height: '4px', backgroundColor: '#9dec6e', borderRadius: '4px' }}></div>
        <div style={{ width: '60px', height: '4px', backgroundColor: '#9dec6e', borderRadius: '4px' }}></div>
        <div style={{ width: '60px', height: '4px', backgroundColor: '#e0e0e0', borderRadius: '4px' }}></div>
      </div>

      <div className="button-group">
        <Button variant="google" icon={<GoogleIcon />}>
          Continue with Google
        </Button>
        <Button variant="apple" icon={<AppleIcon />}>
          Continue with Apple
        </Button>
        <Button variant="guest" icon={<User size={20} />}>
          Continue As Guest
        </Button>
      </div>

      <div style={{ textAlign: 'center', marginTop: 'auto' }}>
        <p className="footer-text">
          Already have an account? 
          <Link href="/login" className="footer-link">Log in</Link>
        </p>
      </div>
    </main>
  );
}
