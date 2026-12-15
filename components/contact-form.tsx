"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <form className="contact-form" onSubmit={submit} onChange={() => setSubmitted(false)} aria-describedby="demo-note">
      {/* Unnamed fields keep demo input out of native form submissions before hydration. */}
      <div className="grid gap-5 sm:grid-cols-2">
        <label htmlFor="demo-name">이름<input id="demo-name" autoComplete="name" maxLength={80} required /></label>
        <label htmlFor="demo-email">이메일<input id="demo-email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label htmlFor="demo-message">문의 내용<textarea id="demo-message" rows={4} maxLength={2000} required /></label>
      <button className="button button-dark" type="submit">데모 문의 남기기 <span aria-hidden="true">↗</span></button>
      <p className="status" role="status">{submitted && "데모 제출을 완료했습니다. 입력 내용은 전송되거나 저장되지 않습니다."}</p>
    </form>
  );
}

