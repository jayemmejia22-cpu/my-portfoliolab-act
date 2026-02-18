// src/components/SubmissionSuccess.js
import React from 'react';

function SubmissionSuccess({ data, navigate }) {
  if (!data) {
    navigate('home');
    return null;
  }

  return (
    <div className="page">
      <div className="success-wrap">
        <div className="success-card">
          <div className="success-icon">✅</div>
          <h2>Thank you, {data.name}!</h2>
          <p>
            Your message has been sent successfully. I'll get back to you at{' '}
            <strong>{data.email}</strong> as soon as possible.
          </p>

          <div className="success-data">
            {[
              { key: 'Name',    val: data.name },
              { key: 'Email',   val: data.email },
              { key: 'Subject', val: data.subject },
              { key: 'Message', val: data.message.length > 120 ? data.message.substring(0, 120) + '…' : data.message },
            ].map((row, i) => (
              <div key={i} className="sdr">
                <span className="key">{row.key}</span>
                <span className="val">{row.val}</span>
              </div>
            ))}
          </div>

          <button className="btn-primary btn-full" onClick={() => navigate('home')}>
            🏠 Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default SubmissionSuccess;