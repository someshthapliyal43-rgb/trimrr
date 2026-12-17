import SignalKnot from "@/components/signal-knot";
import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {ArrowUpRight, Link2, QrCode, BarChart3} from "lucide-react";

export default function LandingPage() {
  const [url, setUrl] = useState("");
  const navigate = useNavigate();
  return <div className="landing">
    <section className="hero">
      <div className="hero-copy">
        <h1>A shorter link.<br/><em>A wider reach.</em></h1>
        <p>Turn sprawling URLs into tidy links. Share them anywhere and see where every click comes from.</p>
        <form onSubmit={e => {e.preventDefault(); navigate("/auth?" + new URLSearchParams({createNew:url}));}}>
          <Link2 size={20}/><input aria-label="URL to shorten" type="url" required placeholder="Paste your long URL" value={url} onChange={e=>setUrl(e.target.value)}/>
          <button>Shorten <ArrowUpRight size={17}/></button>
        </form>
      </div>
      <div className="link-art"><SignalKnot/></div>
    </section>
    <section className="features"><h2>Inside the workspace</h2><div className="feature-grid">
      {[[Link2,"Custom links","Give your links a memorable name."],[QrCode,"QR sharing","Download a QR code for print or screens."],[BarChart3,"Click insights","Explore clicks by device and location."]].map(([Icon,title,copy])=><article key={title}><Icon size={26}/><h3>{title}</h3><p>{copy}</p></article>)}
    </div></section>
    <section className="faq"><h2>Common questions</h2>{[["How does shortening work?","Paste a destination URL, sign in, and create a short link from your workspace."],["Do I need an account?","An account lets you create links and keep their QR codes and click statistics together."],["Where can I find my analytics?","Open a link from your dashboard to see its click count, devices, and locations."]].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
  </div>;
}


