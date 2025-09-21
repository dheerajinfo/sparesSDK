import React, { useState, useEffect, useRef } from 'react';
import Stack from '../library/layouts/Stack';
import InputLabel from '../library/components/Input/InputLabel';
import InputForm from '../library/components/Input/InputForm';
import Textarea from '../library/components/Textarea';
import Inline from '../library/layouts/Inline';
import Button from '../library/components/Button';
import Box from '../library/layouts/Box';
import CheckboxSelector from '../library/components/Checkbox/CheckboxSelector';
import Select from '../library/components/Select/Select';
import SelectPlaceholder from '../library/components/Select/SelectPlaceholder';
import SelectPanel from '../library/components/Select/SelectPanel';
import SelectItem from '../library/components/Select/SelectItem';

export const sanitizeName = (str, maxLength = 20) => {
  if (!str) return '';
  return str.replace(/<[^>]*>?/gm, '').slice(0, maxLength);
};

export const sanitizeEmail = (str, maxLength = 40) => {
  if (!str) return '';
  return str.replace(/[^a-zA-Z0-9@._-]/g, '').slice(0, maxLength);
};

export const sanitizeNotes = (str, maxLength = 60) => {
  if (!str) return '';
  return str.replace(/<[^>]*>?/gm, '').slice(0, maxLength);
};


function Contact() {
  const [openBudget, setOpenBudget] = useState(false);   
  const [openCountry, setOpenCountry] = useState(false); 
  const [selectedBudget, setSelectedBudget] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [agree, setAgree] = useState(false);
  const [message, setMessage] = useState(''); 
  const [messageType, setMessageType] = useState(''); 
  const budgetRef = useRef(null);
  const countryRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (budgetRef.current && !budgetRef.current.contains(event.target)) {
        setOpenBudget(false);
      }
      if (countryRef.current && !countryRef.current.contains(event.target)) {
        setOpenCountry(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (type, value) => {
    if (type === "budget") {
      setSelectedBudget(value);
      setOpenBudget(false);
    } else if (type === "country") {
      setSelectedCountry(value);
      setOpenCountry(false);
    }
  };

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim()) {
      setMessage("Name and Email are required");
      setMessageType("error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setMessage("Please enter a valid email address");
      setMessageType("error");
      return;
    }

    if (!agree) {
      setMessage("You must agree to the terms to submit");
      setMessageType("error");
      return;
    }

    const formData = {
      name: sanitizeName(name),
      email: sanitizeEmail(email),
      budget: selectedBudget || "$1000",
      country: selectedCountry || "IN",
      notes: sanitizeNotes(notes),
      agree
    };

    try {
      const res = await fetch("http://localhost:3000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (res.ok) {
        setMessage("Form submitted successfully!");
        setMessageType("success");
        setName('');
        setEmail('');
        setSelectedBudget('');
        setSelectedCountry('');
        setNotes('');
        setAgree(false);
      } else {
        setMessage(data.message || "Submission failed");
        setMessageType("error");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
      setMessageType("error");
    }
  };

  return (
    <Stack className='text-white py-24'>
      <h3 className='text-3xl mb-12'>Let's Talk</h3>
      <Box className='lg:px-8 py-12 border border-white/10 p-4 max-w-fit h-fit rounded-4'>
        <Stack className='gap-6 w-fit'>

          <div className='flex flex-col lg:flex-row gap-6'>  
            <Stack className='gap-2 w-full'>
              <InputLabel className='text-tiny'>Name *</InputLabel>
              <InputForm
                value={name}
                maxLength={20}
                onChange={(e) => setName(sanitizeName(e.target.value))}                
                placeholder='your name'
                className='bg-surface text-white/50 lg:w-32 h-10 border border-white/10 focus:outline-none focus:ring-none focus:border-white/30 placeholder:text-white placeholder:text-sm'
              />
            </Stack>
            <Stack className='gap-2 w-full'>
              <InputLabel className='text-tiny'>Email *</InputLabel>
              <InputForm
                type="email"
                value={email}
                maxLength={40}
                onChange={(e) => setEmail(sanitizeEmail(e.target.value))}
                placeholder='name@email.com'
                className='bg-surface text-white/50 lg:w-32 h-10 border border-white/10 focus:outline-none focus:ring-none focus:border-white/30 placeholder:text-white placeholder:text-sm'
              />
            </Stack>
          </div>

          <div className='flex flex-col lg:flex-row gap-6'>
            <Stack className='gap-2 w-full'>
              <p className='text-tiny'>Budget</p>
              <div ref={budgetRef} className='relative'>
                <Select className="bg-surface text-white/50 lg:w-32 h-10 border border-white/10 focus:outline-none focus:ring-none focus:border-white/30">
                  <SelectPlaceholder
                    className="text-white/50 text-sm px-2 h-10"
                    onClick={() => setOpenBudget(prev => !prev)}
                  >
                    {selectedBudget || "$1000"}
                  </SelectPlaceholder>
                  {openBudget && (
                    <SelectPanel className="absolute bg-surface px-4 py-6 flex flex-col gap-4 text-white/50 w-32 z-50 text-sm">
                      {['>$750', '$1000', '$1500', '$2000'].map(item => (
                        <SelectItem
                          key={item}
                          className={`text-sm h-8 flex items-start ${selectedBudget === item ? 'text-white' : ''}`}
                          onClick={() => handleSelect("budget", item)}
                        >
                          {item}
                        </SelectItem>
                      ))}
                    </SelectPanel>
                  )}
                </Select>
              </div>
            </Stack>

            <Stack className='gap-2 w-full'>
              <p className='text-tiny'>Country</p>
              <div ref={countryRef} className='relative'>
                <Select className="bg-surface text-white lg:w-32 h-10 border border-white/10 focus:outline-none focus:ring-none focus:border-white/30">
                  <SelectPlaceholder
                    className="text-white/50 text-sm px-2 h-10"
                    onClick={() => setOpenCountry(prev => !prev)}
                  >
                    {selectedCountry || "IN"}
                  </SelectPlaceholder>
                  {openCountry && (
                    <SelectPanel className="absolute bg-surface px-4 py-6 flex flex-col gap-4 text-white w-32 z-50 text-sm">
                      {['IN', 'USA', 'UK', 'AUS'].map(item => (
                        <SelectItem
                          key={item}
                          className={`text-sm h-8 flex items-start ${selectedCountry === item ? 'text-white' : ''}`}
                          onClick={() => handleSelect("country", item)}
                        >
                          {item}
                        </SelectItem>
                      ))}
                    </SelectPanel>
                  )}
                </Select>
              </div>
            </Stack>
          </div>

          <Stack className='gap-6'>
            <Stack className='gap-2'>
              <InputLabel className='text-tiny'>Notes</InputLabel>
              <Textarea
                value={notes}
                maxLength={60} 
                onChange={(e) => setNotes(sanitizeNotes(e.target.value))}
                placeholder="Notes"
                rows={5}
                className='text-white/50 border border-white/10 p-2 focus:outline-none focus:ring-none focus:border-white/30 placeholder-white/50 text-sm bg-surface noscrollbar'
              />
            </Stack>

            <CheckboxSelector
              id="agree"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              label="I agree to the terms *"
              className="text-white text-sm font-normal tracking-widest"
              boxClassName="h-4 w-4 border-white/20 peer-checked:bg-white peer-checked:border-white"
              checkmarkClassName="text-lg"
            />

            <Inline className='gap-4'>
              <Button className='bg-surface px-5 h-8' onClick={handleSubmit}>Submit</Button>
              <Button className='bg-white/10 text-white px-5 h-8'>Cancel</Button>
            </Inline>

            {message && (
              <div className={`text-sm mt-2 ${messageType === 'success' ? 'text-white' : 'text-white'}`}>
                {message}
              </div>
            )}
          </Stack>
        </Stack>
      </Box>
    </Stack>
  );
}

export default Contact;
