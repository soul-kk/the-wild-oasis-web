'use client';

import { useState } from 'react';
import { updateProfile } from '../_lib/actions';
import SubmitButton from './SubmitButton';

function UpdateProfileForm({ guest, children }) {
  //处于教学目的，把这个组件变为client component
  const [count, setCount] = useState();

  const { fullName, email, nationality, nationalID, countryFlag } = guest;

  return (
    <form action={updateProfile} className="flex flex-col gap-6 bg-primary-900 px-12 py-8 text-lg">
      <div className="space-y-2">
        <label>Full name</label>
        <input
          disabled
          name="fullName"
          defaultValue={fullName}
          className="w-full rounded-sm bg-primary-200 px-5 py-3 text-primary-800 shadow-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <label>Email address</label>
        <input
          disabled
          className="w-full rounded-sm bg-primary-200 px-5 py-3 text-primary-800 shadow-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
          name="email"
          defaultValue={email}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="nationality">Where are you from?</label>
          <img src={countryFlag} alt="Country flag" className="h-5 rounded-sm" />
        </div>
        {children}
      </div>

      <div className="space-y-2">
        <label htmlFor="nationalID">National ID number</label>
        <input
          name="nationalID"
          className="w-full rounded-sm bg-primary-200 px-5 py-3 text-primary-800 shadow-sm"
          defaultValue={nationalID}
        />
      </div>

      <div className="flex items-center justify-end gap-6">
        <SubmitButton pendingLabel={'updating....'}>update Profile</SubmitButton>
      </div>
    </form>
  );
}

export default UpdateProfileForm;
