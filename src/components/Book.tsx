import HTMLFlipBook from "react-pageflip";
import { useEffect, useState } from "react";
import { portfolioData } from "../data/portfolioData";

export const Book = () => {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 768px)');
    // Initial sync
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener?.('change', handler);
    // Fallback for older browsers
    // @ts-ignore
    mq.addListener && mq.addListener(handler);
    return () => {
      mq.removeEventListener?.('change', handler);
      // @ts-ignore
      mq.removeListener && mq.removeListener(handler);
    };
  }, []);
  const renderPageContent = (page: typeof portfolioData[0]) => {
    switch (page.type) {
      case 'cover':
        return (
          <div className="page-content cover">
            <div className="cover-content">
              <h1 className="cover-title">{page.content.heading}</h1>
              <h2 className="cover-subtitle">{page.content.subheading}</h2>
              <p className="cover-description">{page.content.description}</p>
              <div className="cover-decoration">
                <div className="decoration-line"></div>
                <div className="decoration-circle"></div>
                <div className="decoration-line"></div>
              </div>
            </div>
          </div>
        );

      case 'about':
        return (
          <div className="page-content">
            <h2 className="page-title">{page.content.heading}</h2>
            <p className="page-description">{page.content.description}</p>
            {page.content.details && (
              <ul className="details-list">
                {page.content.details.map((detail, index) => (
                  <li key={index} className="detail-item">{detail}</li>
                ))}
              </ul>
            )}
          </div>
        );

      case 'skills':
        return (
          <div className="page-content">
            <h2 className="page-title">{page.content.heading}</h2>
            {page.content.technologies && (
              <div className="skills-grid">
                {page.content.technologies.map((tech, index) => (
                  <span key={index} className="skill-tag">{tech}</span>
                ))}
              </div>
            )}
          </div>
        );

      case 'project':
        return (
          <div className="page-content">
            <h2 className="page-title">{page.content.heading}</h2>
            <p className="page-description">{page.content.description}</p>
            {page.content.technologies && (
              <div className="tech-tags">
                {page.content.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            )}
            {page.content.details && (
              <ul className="project-features">
                {page.content.details.map((detail, index) => (
                  <li key={index} className="feature-item">{detail}</li>
                ))}
              </ul>
            )}
            {page.content.links && (
              <div className="project-links">
                {page.content.links.github && (
                  <a href={page.content.links.github} className="project-link" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                )}
                {page.content.links.live && (
                  <a href={page.content.links.live} className="project-link" target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                )}
                {page.content.links.demo && (
                  <a href={page.content.links.demo} className="project-link" target="_blank" rel="noopener noreferrer">
                    Demo
                  </a>
                )}
              </div>
            )}
          </div>
        );

      case 'experience':
        return (
          <div className="page-content">
            <h2 className="page-title">{page.content.heading}</h2>
            {page.content.details && (
              <ul className="experience-list">
                {page.content.details.map((detail, index) => (
                  <li key={index} className="experience-item">{detail}</li>
                ))}
              </ul>
            )}
          </div>
        );

      case 'contact':
        return (
          <div className="page-content">
            <h2 className="page-title">{page.content.heading}</h2>
            <p className="page-description">{page.content.description}</p>
            {page.content.contact && (
              <div className="contact-info">
                {page.content.contact.email && (
                  <div className="contact-item">
                    <span className="contact-label">Email:</span>
                    <a href={`mailto:${page.content.contact.email}`} className="contact-link">
                      {page.content.contact.email}
                    </a>
                  </div>
                )}
                {page.content.contact.phone && (
                  <div className="contact-item">
                    <span className="contact-label">Phone:</span>
                    <span>{page.content.contact.phone}</span>
                  </div>
                )}
                {page.content.contact.location && (
                  <div className="contact-item">
                    <span className="contact-label">Location:</span>
                    <span>{page.content.contact.location}</span>
                  </div>
                )}
                {page.content.contact.social && (
                  <div className="social-links">
                    {Object.entries(page.content.contact.social).map(([platform, url]) => (
                      <a key={platform} href={url} className="social-link" target="_blank" rel="noopener noreferrer">
                        {platform.charAt(0).toUpperCase() + platform.slice(1)}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        );

      default:
        return (
          <div className="page-content">
            <h2 className="page-title">{page.title}</h2>
            <p className="page-description">{page.content.description}</p>
          </div>
        );
    }
  };

  return (
    <div className="book-container">
      <HTMLFlipBook
        width={370}
        height={500}
        minWidth={370}
        maxWidth={370}
        minHeight={500}
        maxHeight={500}
        maxShadowOpacity={0.4}
        drawShadow={true}
        showCover={true}
        size="fixed"
        className="flip-book"
        style={{}}
        startPage={0}
        flippingTime={800}
        usePortrait={isMobile}
        startZIndex={0}
        autoSize={false}
        clickEventForward={true}
        useMouseEvents={true}
        swipeDistance={30}
        showPageCorners={true}
        disableFlipByClick={false}
        mobileScrollSupport={true}
      >
        {portfolioData.map((page) => (
          <div
            className={`page ${page.type}`}
            key={page.id}
            data-density={page.type === 'cover' ? 'hard' : 'soft'}
          >
            {renderPageContent(page)}
          </div>
        ))}
      </HTMLFlipBook>
    </div>
  );
};
