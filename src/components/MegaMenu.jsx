import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { megaMenuConfigs } from "../data/navigation";
import Button from "./Button";
import OptimizedImage from "./OptimizedImage";

export default function MegaMenu({ activeKey, onClose }) {
  if (!activeKey || !megaMenuConfigs[activeKey]) return null;

  const config = megaMenuConfigs[activeKey];

  return (
    <div className="mega-menu" role="region" aria-label={config.title}>
      <div className="container">
        <div className="mega-menu__grid">
          <div className="mega-menu__intro">
            <h3>{config.title}</h3>
            <p>{config.description}</p>
            <Button to={config.ctaPath} variant="primary" size="sm" onClick={onClose}>
              {config.ctaLabel}
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          </div>

          <div className="mega-menu__items">
            {config.items.map((item) => (
              <Link key={item.title} to={item.path} className="mega-card" onClick={onClose}>
                <OptimizedImage
                  src={item.image}
                  alt={item.title}
                  className="mega-card__thumb"
                  width={56}
                  height={56}
                  fetchpriority="low"
                />
                <div>
                  <div className="mega-card__title">{item.title}</div>
                  <div className="mega-card__desc">{item.description}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
