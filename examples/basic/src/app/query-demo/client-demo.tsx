'use client';

import React, { useEffect, useState } from 'react';
import {
  useQueryState,
  useQueryStates,
  asString,
  asInteger,
  asFloat,
  asBoolean,
  asArrayOf,
  asJson,
  asIsoDate,
  createParser,
  usePagination,
  useSearchFilters,
} from '@farm.js/core/query/client';

const parseAsColor = createParser({
  parse: (value: string) => {
    const validColors = ['red', 'blue', 'green', 'yellow', 'purple'];
    return validColors.includes(value) ? value : null;
  },
  serialize: (value: string) => value,
});

// @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo
export default function ClientQueryDemo() {
  const [search, setSearch] = useQueryState('search', asString);
  const [count, setCount] = useQueryState('count', asInteger.withDefault!(0));
  const [price, setPrice] = useQueryState('price', asFloat);
  const [enabled, setEnabled] = useQueryState('enabled', asBoolean.withDefault!(false));
  const [color, setColor] = useQueryState('color', parseAsColor);
  const [date, setDate] = useQueryState('date', asIsoDate);
  const [tags, setTags] = useQueryState('tags', asArrayOf(asString).withDefault!([]));
  
  const filtersParser = createParser<{ category: string; sort: string }>({
    parse: (value: string) => {
      try {
        return JSON.parse(value);
      } catch {
        return null;
      }
    },
    serialize: (value: { category: string; sort: string }) => JSON.stringify(value),
  });
  const [filters, setFilters] = useQueryState('filters', filtersParser);

  const [multiState, setMultiState] = useQueryStates({
    name: asString,
    age: asInteger,
    active: asBoolean.withDefault!(true),
  });

  const pagination = usePagination({
    defaultPage: 1,
    defaultLimit: 10,
  });

  const searchFilters = useSearchFilters({
    searchKey: 'q',
    defaultFilters: { category: 'all', sort: 'name' },
  });

  const [jsonInput, setJsonInput] = useState('{"category": "tech", "sort": "date"}');
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    setCurrentUrl(window.location.href);
  });

  const handleJsonUpdate = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setFilters(parsed);
    } catch (error) {
      alert('Invalid JSON');
    }
  };

  const clearAll = () => {
    setSearch(null);
    setCount(0);
    setPrice(null);
    setEnabled(false);
    setColor(null);
    setDate(null);
    setTags([]);
    setFilters(null);
    setMultiState({ name: null, age: null, active: true });
    pagination.resetPagination();
    searchFilters.clearFilters();
    window.history.pushState({}, '', window.location.pathname);
  };

  return (
    <div className="bg-purple-50 border border-purple-200 p-6 rounded-lg">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Basic useQueryState Examples</h3>
          
          <div className="space-y-4">
            <div>
              <label /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.label */ className="block text-sm font-medium mb-2">Search:</label>
              <input /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.input */
                type="text"
                value={search || ''}
                onChange={(e) => setSearch(e.target.value || null)}
                placeholder="Enter search term..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.label-2 */ className="block text-sm font-medium mb-2">Count: {count}</label>
              <div className="flex gap-2">
                <button /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.button */
                  onClick={() => setCount((count || 0) - 1)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  -
                </button>
                <button /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.button-2 */
                  onClick={() => setCount((count || 0) + 1)}
                  className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.label-3 */ className="block text-sm font-medium mb-2">Price:</label>
              <input /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.number */
                type="number"
                step="0.01"
                value={price || ''}
                onChange={(e) => setPrice(e.target.value ? parseFloat(e.target.value) : null)}
                placeholder="Enter price..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.label-4 */ className="flex items-center">
                <input /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.checkbox */
                  type="checkbox"
                  checked={enabled || false}
                  onChange={(e) => setEnabled(e.target.checked)}
                  className="mr-2"
                />
                <span className="text-sm font-medium">Enabled</span>
              </label>
            </div>

            <div>
              <label /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.label-5 */ className="block text-sm font-medium mb-2">Color:</label>
              <select /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.select */
                value={color || ''}
                onChange={(e) => setColor(e.target.value || null)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 w-full"
              >
                <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option */ value="">Select color</option>
                <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-2 */ value="red">Red</option>
                <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-3 */ value="blue">Blue</option>
                <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-4 */ value="green">Green</option>
                <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-5 */ value="yellow">Yellow</option>
                <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-6 */ value="purple">Purple</option>
              </select>
            </div>

            <div>
              <label /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.label-6 */ className="block text-sm font-medium mb-2">Date:</label>
              <input /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.date */
                type="date"
                value={date ? date.toISOString().split('T')[0] : ''}
                onChange={(e) => setDate(e.target.value ? new Date(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.label-7 */ className="block text-sm font-medium mb-2">Tags:</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {(tags || []).map((tag, index) => (
                  <span key={index} className="flex items-center bg-purple-100 text-purple-800 text-xs px-2.5 py-0.5 rounded-full">
                    {tag}
                    <button /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.button-3 */
                      onClick={() => setTags((tags || []).filter((_, i) => i !== index))}
                      className="ml-1 text-purple-600 hover:text-purple-900"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
              <input /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.input-2 */
                type="text"
                placeholder="Add tag (press Enter)..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const newTag = (e.target as HTMLInputElement).value.trim();
                    if (newTag && !(tags || []).includes(newTag)) {
                      setTags([...(tags || []), newTag]);
                      (e.target as HTMLInputElement).value = '';
                    }
                  }
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Advanced Examples</h3>
          
          <div className="space-y-4">
            <div>
              <label /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.label-8 */ className="block text-sm font-medium mb-2">JSON Filters:</label>
              <div className="flex gap-2 mb-2">
                <input /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.input-3 */
                  type="text"
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.button-4 */
                  onClick={handleJsonUpdate}
                  className="px-3 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
                >
                  Update
                </button>
              </div>
              <pre className="bg-gray-100 p-2 rounded text-xs">
                {JSON.stringify(filters, null, 2)}
              </pre>
            </div>

            <div>
              <label /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.label-9 */ className="block text-sm font-medium mb-2">Multi State:</label>
              <div className="space-y-2">
                <input /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.input-4 */
                  type="text"
                  value={multiState?.name || ''}
                  onChange={(e) => setMultiState({ ...multiState, name: e.target.value || null })}
                  placeholder="Name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <input /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.number-2 */
                  type="number"
                  value={multiState.age || ''}
                  onChange={(e) => setMultiState({ ...multiState, age: e.target.value ? parseInt(e.target.value) : null })}
                  placeholder="Age"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <label /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.label-10 */ className="flex items-center">
                  <input /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.checkbox-2 */
                    type="checkbox"
                    checked={multiState.active || false}
                    onChange={(e) => setMultiState({ ...multiState, active: e.target.checked })}
                    className="mr-2"
                  />
                  <span className="text-sm">Active</span>
                </label>
              </div>
            </div>

            <div>
              <label /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.label-11 */ className="block text-sm font-medium mb-2">Pagination:</label>
              <div className="flex items-center gap-2 flex-wrap">
                <button /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.button-5 */
                  onClick={() => pagination.setPage(pagination.page - 1)}
                  disabled={pagination.page <= 1}
                  className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="text-sm">Page {pagination.page} of 10</span>
                <button /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.button-6 */
                  onClick={() => pagination.setPage(pagination.page + 1)}
                  disabled={pagination.page >= 10}
                  className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50"
                >
                  Next
                </button>
                <select /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.select-2 */
                  value={pagination.limit}
                  onChange={(e) => pagination.setLimit(parseInt(e.target.value))}
                  className="px-2 py-1 border border-gray-300 rounded"
                >
                  <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-7 */ value={5}>5 per page</option>
                  <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-8 */ value={10}>10 per page</option>
                  <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-9 */ value={20}>20 per page</option>
                </select>
              </div>
            </div>

            <div>
              <label /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.label-12 */ className="block text-sm font-medium mb-2">Search Filters:</label>
              <div className="space-y-2">
                <input /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.input-5 */
                  type="text"
                  value={searchFilters.search || ''}
                  onChange={(e) => searchFilters.setSearch(e.target.value || null)}
                  placeholder="Search..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <div className="flex gap-2">
                  <select /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.select-3 */
                    value={searchFilters.filters.category || 'all'}
                    onChange={(e) => searchFilters.setFilters({ ...searchFilters.filters, category: e.target.value })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 flex-1"
                  >
                    <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-10 */ value="all">All Categories</option>
                    <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-11 */ value="tech">Technology</option>
                    <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-12 */ value="business">Business</option>
                    <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-13 */ value="lifestyle">Lifestyle</option>
                  </select>
                  <select /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.select-4 */
                    value={searchFilters.filters.sort || 'name'}
                    onChange={(e) => searchFilters.setFilters({ ...searchFilters.filters, sort: e.target.value })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 flex-1"
                  >
                    <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-14 */ value="name">Sort by Name</option>
                    <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-15 */ value="date">Sort by Date</option>
                    <option /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.option-16 */ value="price">Sort by Price</option>
                  </select>
                </div>
                <button /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.button-7 */
                  onClick={searchFilters.clearFilters}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 w-full"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Current URL State</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium mb-2">Basic State:</h4>
            <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
              {JSON.stringify({
                search,
                count,
                price,
                enabled,
                color,
                date: date?.toISOString(),
                tags,
                filters,
              }, null, 2)}
            </pre>
          </div>
          <div>
            <h4 className="font-medium mb-2">Advanced State:</h4>
            <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
              {JSON.stringify({
                multiState,
                pagination: {
                  page: pagination.page,
                  limit: pagination.limit,
                  offset: pagination.offset,
                },
                searchFilters: {
                  search: searchFilters.search,
                  filters: searchFilters.filters,
                },
              }, null, 2)}
            </pre>
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-4">
        <button /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.button-8 */
          onClick={clearAll}
          className="px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          Clear All State
        </button>
        <button /* @uxid examples/basic/src/app/query-demo/client-demo::ClientQueryDemo.button-9 */
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
        >
          Reload Page
        </button>
      </div>

      <div className="mt-6 bg-purple-100 p-4 rounded-lg">
        <h4 className="font-medium mb-2">Current URL:</h4>
        <code className="text-sm text-purple-800 break-all">
          {currentUrl}
        </code>
      </div>
    </div>
  );
}
