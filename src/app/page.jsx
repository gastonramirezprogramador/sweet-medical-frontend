import { Navigation } from "./_components/Navigation";
import { Hero } from "./_components/Hero";
import { Benefits } from "./_components/Benefits";
import { Footer } from "./_components/Footer";
import { MedicalGuide } from "./_components/MedicalGuide";
import { Contact } from "./_components/Contact";

export default function Landing() {
	return (
		<div className="bg-slate-50 text-slate-800 font-sans antialiased min-h-screen">
			<Navigation />
			
			<main id="main-content">
				<Hero />
                <MedicalGuide />
				<Benefits />
                <Contact />
			</main>

			<Footer />
		</div>
	);
}