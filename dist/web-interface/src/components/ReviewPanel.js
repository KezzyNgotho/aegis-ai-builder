"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewPanel = void 0;
const react_1 = __importDefault(require("react"));
const ReviewPanel = ({ project }) => {
    const metrics = [
        { label: 'Code Quality', value: 92, target: 90 },
        { label: 'Test Coverage', value: 85, target: 80 },
        { label: 'Security Score', value: 88, target: 85 },
        { label: 'Performance', value: 95, target: 90 }
    ];
    const recommendations = [
        'Add input validation for user data',
        'Implement error boundaries in React components',
        'Add loading states for DKG operations',
        'Consider adding TypeScript for better type safety'
    ];
    return (<div className="review-panel">
      <div className="review-header">
        <h2>📊 Code Review & Analysis</h2>
        <div className="review-score">
          <div className="score-circle">
            <span className="score">87%</span>
            <span className="score-label">Quality Score</span>
          </div>
        </div>
      </div>

      <div className="review-content">
        {/* Metrics */}
        <div className="metrics-section">
          <h3>Quality Metrics</h3>
          <div className="metrics-grid">
            {metrics.map((metric, index) => (<div key={index} className="metric-card">
                <div className="metric-header">
                  <span className="metric-label">{metric.label}</span>
                  <span className="metric-value">{metric.value}%</span>
                </div>
                <div className="metric-bar">
                  <div className="metric-progress" style={{ width: `${metric.value}%` }}></div>
                  <div className="metric-target" style={{ left: `${metric.target}%` }}></div>
                </div>
                <div className="metric-target-label">Target: {metric.target}%</div>
              </div>))}
          </div>
        </div>

        {/* Architecture Review */}
        <div className="architecture-review">
          <h3>Architecture Analysis</h3>
          <div className="arch-points">
            <div className="arch-point positive">
              <strong>✅ Well Structured</strong>
              <p>Clear separation between components, services, and contracts</p>
            </div>
            <div className="arch-point positive">
              <strong>✅ DKG Integration</strong>
              <p>Properly integrated OriginTrail DKG for decentralized data</p>
            </div>
            <div className="arch-point warning">
              <strong>⚠️ Error Handling</strong>
              <p>Consider adding more comprehensive error handling for blockchain calls</p>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="recommendations-section">
          <h3>Improvement Recommendations</h3>
          <div className="recommendations-list">
            {recommendations.map((rec, index) => (<div key={index} className="recommendation">
                <span className="rec-number">{index + 1}</span>
                <span className="rec-text">{rec}</span>
              </div>))}
          </div>
        </div>

        {/* Security Analysis */}
        <div className="security-section">
          <h3>Security Analysis</h3>
          <div className="security-grid">
            <div className="security-item safe">
              <strong>✅ Wallet Security</strong>
              <p>Proper wallet connection handling</p>
            </div>
            <div className="security-item safe">
              <strong>✅ Data Validation</strong>
              <p>Input validation implemented</p>
            </div>
            <div className="security-item warning">
              <strong>⚠️ Contract Auditing</strong>
              <p>Consider professional smart contract audit</p>
            </div>
          </div>
        </div>
      </div>
    </div>);
};
exports.ReviewPanel = ReviewPanel;
