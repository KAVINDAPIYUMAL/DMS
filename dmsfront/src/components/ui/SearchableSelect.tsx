'use client';

import React, { useState, useRef, useEffect, useMemo, useId } from 'react';
import type { SelectOption } from '@/types/request';

export interface SearchableSelectProps {
  id?: string;
  name?: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  className?: string;
  triggerClassName?: string;
  ariaLabel?: string;
}

export function SearchableSelect({
  id,
  name,
  value,
  options,
  onChange,
  onBlur,
  placeholder = 'Select option',
  searchPlaceholder = '',
  disabled = false,
  required = false,
  error = false,
  className = '',
  triggerClassName = '',
  ariaLabel,
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const generatedId = useId();
  const selectId = id || generatedId;
  const listboxId = `${selectId}-listbox`;

  // Filter options based on typed search query
  const filteredOptions = useMemo(() => {
    if (!search.trim()) return options;
    const query = search.toLowerCase();
    return options.filter((opt) => opt.label.toLowerCase().includes(query));
  }, [options, search]);

  // Selected option object
  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  const effectiveOpen = isOpen && !disabled;

  const openDropdown = () => {
    if (disabled) return;
    const initialIdx = options.findIndex((opt) => opt.value === value);
    setHighlightedIndex(initialIdx >= 0 ? initialIdx : 0);
    setSearch('');
    setIsOpen(true);
  };

  const closeDropdown = () => {
    setIsOpen(false);
    setSearch('');
    setHighlightedIndex(-1);
  };

  // Focus the search input when opened
  useEffect(() => {
    if (!effectiveOpen) return;
    const timer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 20);
    return () => clearTimeout(timer);
  }, [effectiveOpen]);

  // Handle clicking outside to close
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        if (effectiveOpen) {
          closeDropdown();
          onBlur?.();
        }
      }
    }

    if (effectiveOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [effectiveOpen, onBlur]);

  // Scroll highlighted item into view
  useEffect(() => {
    if (highlightedIndex >= 0 && listRef.current) {
      const items = listRef.current.querySelectorAll('li[role="option"]');
      const item = items[highlightedIndex] as HTMLElement | undefined;
      item?.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightedIndex]);

  const handleSelect = (val: string) => {
    onChange(val);
    closeDropdown();
    triggerButtonRef.current?.focus();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openDropdown();
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDropdown();
      triggerButtonRef.current?.focus();
      onBlur?.();
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredOptions.length === 0) return;
      setHighlightedIndex((prev) =>
        prev < filteredOptions.length - 1 ? prev + 1 : 0
      );
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredOptions.length === 0) return;
      setHighlightedIndex((prev) =>
        prev > 0 ? prev - 1 : filteredOptions.length - 1
      );
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredOptions.length === 0) return;
      const targetOption =
        highlightedIndex >= 0 && highlightedIndex < filteredOptions.length
          ? filteredOptions[highlightedIndex]
          : filteredOptions[0];
      if (targetOption) {
        handleSelect(targetOption.value);
      }
    }
  };

  return (
    <div className={`relative w-full ${className}`} ref={containerRef}>
      {/* Hidden input for form integration */}
      {name && <input type="hidden" name={name} value={value} />}

      {/* Main Trigger Button matching user's photo */}
      <button
        ref={triggerButtonRef}
        id={selectId}
        type="button"
        role="combobox"
        disabled={disabled}
        onClick={() => {
          if (effectiveOpen) {
            closeDropdown();
          } else {
            openDropdown();
          }
        }}
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="listbox"
        aria-expanded={effectiveOpen}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        aria-required={required}
        aria-invalid={error}
        className={`w-full rounded-md px-3 py-2 text-sm flex items-center justify-between text-left transition-colors cursor-pointer border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#881337] dark:focus-visible:ring-rose-500 focus:border-[#881337] dark:focus:border-rose-500 ${
          error
            ? 'border-red-500 ring-1 ring-red-500'
            : 'border-[var(--surface-border)]'
        } ${
          disabled
            ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-70'
            : 'bg-[var(--surface)] hover:bg-[#fef2f2]/40 hover:border-rose-300 dark:hover:bg-slate-800 dark:hover:border-rose-700/70 text-[var(--foreground)]'
        } ${triggerClassName}`}
      >
        <span className={`truncate font-normal ${!selectedOption ? 'text-slate-500 dark:text-slate-400' : ''}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span
          className="ml-2 shrink-0 text-[10px] text-slate-700 dark:text-slate-300 select-none"
          aria-hidden="true"
        >
          ▼
        </span>
      </button>

      {/* Dropdown Panel */}
      {effectiveOpen && (
        <div
          className="absolute left-0 right-0 top-full mt-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md shadow-lg z-50 overflow-hidden"
          style={{ minWidth: '100%' }}
        >
          {/* Top Search / Typing Area matching photo */}
          <div className="p-2 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setHighlightedIndex(0);
              }}
              onKeyDown={handleSearchKeyDown}
              placeholder={searchPlaceholder}
              aria-label="Search options"
              className="w-full px-3 py-1.5 text-sm rounded border border-[#881337]/60 ring-2 ring-[#881337]/20 dark:border-rose-500/60 dark:ring-rose-500/30 focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400"
            />
          </div>

          {/* Options List */}
          <ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            tabIndex={-1}
            className="max-h-56 overflow-y-auto py-1 scrollbar-thin"
          >
            {filteredOptions.length === 0 ? (
              <li className="px-3.5 py-2.5 text-xs text-slate-400 dark:text-slate-500 text-center italic">
                No matching options
              </li>
            ) : (
              filteredOptions.map((opt, index) => {
                const isSelected = opt.value === value;
                const isHighlighted = index === highlightedIndex;

                return (
                  <li
                    key={opt.value}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(opt.value)}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    className={`px-3.5 py-2 text-sm flex items-center justify-between cursor-pointer select-none transition-colors ${
                      isSelected
                        ? 'bg-[#881337] text-white font-medium hover:bg-[#700f2b] dark:bg-[#9f1239] dark:hover:bg-[#881337]'
                        : isHighlighted
                        ? 'bg-[#fef2f2] dark:bg-rose-950/45 text-[#881337] dark:text-rose-200'
                        : 'text-slate-800 dark:text-slate-200 hover:bg-[#fef2f2] dark:hover:bg-rose-950/40 hover:text-[#881337] dark:hover:text-rose-200'
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && (
                      <svg
                        className="w-4 h-4 text-white shrink-0 ml-2"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default SearchableSelect;
