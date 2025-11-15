import { UISpecification, UIComponent } from './UIGenerator';

export class UIRenderer {
  generateHTML(uiSpec: UISpecification): string {
    const { components, styles } = uiSpec;
    
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${this.getTitle(components)}</title>
    <style>
        ${this.generateCSS(styles)}
    </style>
</head>
<body>
    <div class="app-container">
        ${components.map(component => this.renderComponent(component)).join('\n')}
    </div>
    <script>
        ${this.generateJavaScript(uiSpec)}
    </script>
</body>
</html>`;
  }

  private getTitle(components: UIComponent[]): string {
    const header = components.find(c => c.type === 'header');
    return header?.props?.title || 'Aegis Generated DApp';
  }

  private generateCSS(styles: any): string {
    return `
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: ${styles.typography.fontFamily};
    background-color: ${styles.colors.background};
    color: ${styles.colors.text};
    line-height: 1.6;
}

.app-container {
    min-height: 100vh;
    padding: ${styles.spacing.medium};
}

/* Layout Styles */
.layout-grid {
    display: grid;
    grid-template-columns: repeat(${styles.layout.columns || 1}, 1fr);
    gap: ${styles.layout.gap};
}

.layout-flex {
    display: flex;
    flex-direction: column;
    gap: ${styles.layout.gap};
}

.layout-stack {
    display: flex;
    flex-direction: column;
    gap: ${styles.spacing.large};
}

/* Component Styles */
.header {
    background: ${styles.colors.primary};
    color: white;
    padding: ${styles.spacing.large};
    border-radius: 8px;
    margin-bottom: ${styles.spacing.large};
}

.header h1 {
    font-size: ${styles.typography.headingSize};
    margin-bottom: ${styles.spacing.small};
}

.card {
    background: white;
    border-radius: 8px;
    padding: ${styles.spacing.large};
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    border: 1px solid #e5e7eb;
}

.card h2 {
    color: ${styles.colors.primary};
    margin-bottom: ${styles.spacing.small};
    font-size: 1.25rem;
}

.card p {
    color: #6b7280;
    margin-bottom: ${styles.spacing.medium};
}

.button {
    background: ${styles.colors.primary};
    color: white;
    border: none;
    padding: ${styles.spacing.small} ${styles.spacing.medium};
    border-radius: 6px;
    cursor: pointer;
    font-size: ${styles.typography.bodySize};
    transition: background-color 0.2s;
}

.button:hover {
    background: ${styles.colors.secondary};
}

.button-secondary {
    background: #6b7280;
}

.button-success {
    background: #10B981;
}

.button-danger {
    background: #EF4444;
}

.input-group {
    margin-bottom: ${styles.spacing.medium};
}

.input-group label {
    display: block;
    margin-bottom: ${styles.spacing.small};
    font-weight: 500;
}

.input-group input {
    width: 100%;
    padding: ${styles.spacing.small};
    border: 1px solid #d1d5db;
    border-radius: 6px;
    font-size: ${styles.typography.bodySize};
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: ${styles.spacing.small};
    margin-top: ${styles.spacing.medium};
}

.stat-item {
    text-align: center;
    padding: ${styles.spacing.small};
    background: #f8fafc;
    border-radius: 6px;
}

.stat-value {
    font-size: 1.5rem;
    font-weight: bold;
    color: ${styles.colors.primary};
}

.stat-label {
    font-size: 0.875rem;
    color: #6b7280;
}

.trust-score {
    text-align: center;
    padding: ${styles.spacing.medium};
}

.score-value {
    font-size: 3rem;
    font-weight: bold;
    color: ${styles.colors.accent};
}

.score-label {
    font-size: 1rem;
    color: #6b7280;
}

.footer {
    text-align: center;
    padding: ${styles.spacing.large};
    color: #6b7280;
    margin-top: ${styles.spacing.large};
}

.sidebar {
    background: #f8fafc;
    padding: ${styles.spacing.large};
    border-radius: 8px;
    margin-bottom: ${styles.spacing.large};
}

.sidebar-item {
    padding: ${styles.spacing.small} 0;
    cursor: pointer;
    border-bottom: 1px solid #e5e7eb;
}

.sidebar-item:hover {
    color: ${styles.colors.primary};
}
    `;
  }

  private renderComponent(component: UIComponent): string {
    switch (component.type) {
      case 'header':
        return this.renderHeader(component);
      case 'card':
        return this.renderCard(component);
      case 'button':
        return this.renderButton(component);
      case 'input':
        return this.renderInput(component);
      case 'stats':
        return this.renderStats(component);
      case 'trust-score':
        return this.renderTrustScore(component);
      case 'grid':
        return this.renderGrid(component);
      case 'nft-card':
        return this.renderNFTCard(component);
      case 'button-group':
        return this.renderButtonGroup(component);
      case 'sidebar':
        return this.renderSidebar(component);
      case 'footer':
        return this.renderFooter(component);
      default:
        return `<div>Unknown component: ${component.type}</div>`;
    }
  }

  private renderHeader(component: UIComponent): string {
    return `
    <header class="header">
        <h1>${component.props.title}</h1>
        ${component.props.showNavigation ? '<nav>Navigation</nav>' : ''}
    </header>`;
  }

  private renderCard(component: UIComponent): string {
    const children = component.children ? component.children.map(child => this.renderComponent(child)).join('') : '';
    return `
    <div class="card">
        <h2>${component.props.title}</h2>
        <p>${component.props.description}</p>
        ${children}
    </div>`;
  }

  private renderButton(component: UIComponent): string {
    const variantClass = component.props.variant ? `button-${component.props.variant}` : '';
    return `
    <button class="button ${variantClass}" id="${component.id}">
        ${component.props.text}
    </button>`;
  }

  private renderInput(component: UIComponent): string {
    return `
    <div class="input-group">
        <label for="${component.id}">${component.props.label}</label>
        <input type="${component.props.type || 'text'}" 
               id="${component.id}" 
               placeholder="${component.props.placeholder || ''}">
    </div>`;
  }

  private renderStats(component: UIComponent): string {
    const stats = component.props.items.map((item: any) => `
        <div class="stat-item">
            <div class="stat-value">${item.value}</div>
            <div class="stat-label">${item.label}</div>
        </div>
    `).join('');
    
    return `<div class="stats-grid">${stats}</div>`;
  }

  private renderTrustScore(component: UIComponent): string {
    return `
    <div class="trust-score">
        <div class="score-value">${component.props.score}%</div>
        <div class="score-label">${component.props.label}</div>
    </div>`;
  }

  private renderGrid(component: UIComponent): string {
    const children = component.children ? component.children.map(child => this.renderComponent(child)).join('') : '';
    return `<div class="layout-grid">${children}</div>`;
  }

  private renderNFTCard(component: UIComponent): string {
    return `
    <div class="card">
        <img src="${component.props.image}" alt="${component.props.title}" style="width: 100%; border-radius: 8px; margin-bottom: 1rem;">
        <h3>${component.props.title}</h3>
        <p>Price: ${component.props.price}</p>
    </div>`;
  }

  private renderButtonGroup(component: UIComponent): string {
    const children = component.children ? component.children.map(child => this.renderComponent(child)).join('') : '';
    return `<div style="display: flex; gap: 0.5rem;">${children}</div>`;
  }

  private renderSidebar(component: UIComponent): string {
    const items = component.props.items.map((item: string) => `
        <div class="sidebar-item">${item}</div>
    `).join('');
    
    return `<div class="sidebar">${items}</div>`;
  }

  private renderFooter(component: UIComponent): string {
    return `<footer class="footer">${component.props.text}</footer>`;
  }

  private generateJavaScript(uiSpec: any): string {
    const interactions = uiSpec.interactions || [];
    
    const interactionHandlers = interactions.map((interaction: any) => `
        document.getElementById('${interaction.elementId}').addEventListener('${interaction.event}', function() {
            console.log('${interaction.action} triggered');
            // Add your interaction logic here
            alert('${interaction.action} action performed!');
        });
    `).join('\n');

    return `
    document.addEventListener('DOMContentLoaded', function() {
        ${interactionHandlers}
        
        // Add any additional JavaScript here
        console.log('Aegis AI Builder UI loaded successfully');
    });
    `;
  }
}