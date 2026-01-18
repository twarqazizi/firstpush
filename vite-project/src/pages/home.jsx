import React from 'react';
import './home.css';

export default function Home() {
	return (
		<div className="fta-home">
			<nav className="top-nav">
				<ul>
					<li><a href="#home">Home</a></li>
					<li><a href="#features">About Us</a></li>
					<li><a href="#courses">Service</a></li>
					<li><a href="#testimonials">Testimony</a></li>
					<li><a href="#signup">Contact</a></li>
				</ul>
			</nav>
			<header className="hero" id="home">
				<div className="hero-inner">
					<h1>Forex Trading Academy</h1>
					<p className="lead">Learn professional forex trading with live mentoring and proven strategies.</p>
					<div className="cta-row">
						<a className="btn primary" href="#courses">View Courses</a>
						<a className="btn outline" href="#signup">Get Started</a>
						<a className="btn outline" href="#signup">Get Started</a>
					</div>
				</div>
			</header>

			<main>
				<section id="features" className="features">
					<h2>Why Choose Us</h2>
					<div className="feature-grid">
						<div className="feature">
							<h3>Structured Curriculum</h3>
							<p>Clear step-by-step lessons from basics to advanced strategies.</p>
						</div>
						<div className="feature">
							<h3>Live Mentoring</h3>
							<p>Weekly market sessions and direct feedback from experienced traders.</p>
						</div>
						<div className="feature">
							<h3>Community & Support</h3>
							<p>Active student community, trade rooms, and 1:1 coaching options.</p>
						</div>
					</div>
				</section>

				<section id="courses" className="courses">
					<h2>Popular Courses</h2>
					<div className="course-grid">
						<article className="course">
							<h4>Starter: Forex Foundations</h4>
							<p>Charts, indicators, and solid trade management basics.</p>
							<a className="btn" href="#signup">Enroll</a>
						</article>
						<article className="course">
							<h4>Intermediate: Price Action</h4>
							<p>Master entry/exit techniques, structure, and risk control.</p>
							<a className="btn" href="#signup">Enroll</a>
						</article>
						<article className="course">
							<h4>Advanced: Algo Trading</h4>
							<p>Build, backtest, and deploy automated trading strategies.</p>
							<a className="btn" href="#signup">Enroll</a>
						</article>
					</div>
				</section>

				<section id="testimonials" className="testimonials">
					<h2>Student Success Stories</h2>
					<div className="test-grid">
						<div className="test-card">
							<img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80" alt="Alex P." className="student-img" />
							<blockquote className="test">
								<p>"I turned my hobby into a consistent income stream thanks to the academy."</p>
								<cite>— Alex P.</cite>
							</blockquote>
						</div>
						<div className="test-card">
							<img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80" alt="Maria S." className="student-img" />
							<blockquote className="test">
								<p>"Mentors provided clear feedback and real trade reviews."</p>
								<cite>— Maria S.</cite>
							</blockquote>
						</div>
						<div className="test-card">
							<img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80" alt="John D." className="student-img" />
							<blockquote className="test">
								<p>"The structured curriculum made learning forex trading straightforward and effective."</p>
								<cite>— John D.</cite>
							</blockquote>
						</div>
					</div>
				</section>

				<section id="signup" className="signup">
					<h2>Start Learning Today</h2>
					<p>Join the next cohort and get a free strategy session.</p>
					<a className="btn primary large" href="/signup">Sign Up</a>
				</section>
			</main>

			<footer className="site-footer">
				<small>© {new Date().getFullYear()} Forex Trading Academy — All rights reserved.</small>
			</footer>
		</div>
	);
}

