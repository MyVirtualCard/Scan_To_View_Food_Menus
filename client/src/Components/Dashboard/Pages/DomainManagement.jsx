// components/CustomDomainSettings.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useContext } from 'react';
import { AppContext } from '../../../../Context/Global_Context';
import { FiExternalLink, FiTrash2, FiRefreshCw, FiCheckCircle, FiAlertCircle, FiClock } from 'react-icons/fi';

const CustomDomainSettings = () => {
  const { shop, backendUrl } = useContext(AppContext);
  const [domain, setDomain] = useState('');
  const [customDomains, setCustomDomains] = useState([]);
  const [loading, setLoading] = useState({
    add: false,
    verify: null,
    delete: null
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');




 const fetchCustomDomains = async () => {
  try {
    const res = await axios.get(`${backendUrl}/api/custom-domain/${shop[0]?._id}`);
    if (res.data) {
      setCustomDomains(res.data);
    } else {
      setCustomDomains([]); // Set empty array if no data
      setError('No domains found for this shop');
      setTimeout(() => setError(''), 5000);
    }
  } catch (err) {
    console.error('Fetch domains error:', err);
    setError(err.response?.data?.message || 'Failed to fetch domains');
    setTimeout(() => setError(''), 5000);
  }
};
  useEffect(() => {
    fetchCustomDomains();
  }, [shop[0]?._id]);
  const addDomain = async (e) => {
    e.preventDefault();
    if (!domain) return;
    
    setLoading({ ...loading, add: true });
    setError('');
    setSuccess('');
    
    try {
      const data = {
        shopId: shop[0]?._id,
        shopUsername: shop[0]?.shopUsername,
        customDomain: domain
      };
      
      const res = await axios.post(`${backendUrl}/api/custom-domain`, data);
      setCustomDomains([...customDomains, res.data]);
      setDomain('');
      setSuccess('Domain added successfully!');
      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add domain');
      setTimeout(() => setError(''), 5000);
    } finally {
      setLoading({ ...loading, add: false });
    }
  };

  const verifyDomain = async (domainId) => {
    try {
      setLoading({ ...loading, verify: domainId });
      setError('');
      
      await axios.post(`${backendUrl}/api/custom-domain/${domainId}/verify`);
      await fetchCustomDomains();
      
      setSuccess('DNS verification initiated! This may take a few minutes.');
      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError(err.response?.data?.error || 'Verification failed');
      setTimeout(() => setError(''), 5000);
    } finally {
      setLoading({ ...loading, verify: null });
    }
  };

  const deleteDomain = async (domainId) => {
    try {
      setLoading({ ...loading, delete: domainId });
      setError('');
      
      await axios.delete(`${backendUrl}/api/custom-domain/${domainId}`);
      setCustomDomains(customDomains.filter(d => d._id !== domainId));
      
      setSuccess('Domain removed successfully!');
      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete domain');
      setTimeout(() => setError(''), 5000);
    } finally {
      setLoading({ ...loading, delete: null });
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <FiCheckCircle className="text-green-500" />;
      case 'failed':
        return <FiAlertCircle className="text-red-500" />;
      default:
        return <FiClock className="text-yellow-500" />;
    }
  };

  const openDomainLink = (domain) => {
    window.open(`https://${domain}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Custom Domain Setup</h2>
          <p className="text-sm text-gray-600 mt-1">
            Connect your own domain to your shop: <span className="font-medium">{shop[0]?.shopUsername}</span>
          </p>
        </div>

        {/* Add Domain Form */}
        <div className="px-6 py-4 border-b border-gray-200">
          <form onSubmit={addDomain} className="space-y-4">
            <div>
              <label htmlFor="domain" className="block text-sm font-medium text-gray-700 mb-1">
                Add your custom domain
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  id="domain"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="example.com"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
                <button
                  type="submit"
                  disabled={loading.add}
                  className={`px-4 py-2 rounded-md text-white ${loading.add ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'} transition-colors flex items-center`}
                >
                  {loading.add ? (
                    <>
                      <FiRefreshCw className="animate-spin mr-2" />
                      Adding...
                    </>
                  ) : (
                    'Add Domain'
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Status Messages */}
        <div className="px-6 py-2">
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
              <div className="flex items-center">
                <FiAlertCircle className="text-red-500 mr-2" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          )}
          {success && (
            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
              <div className="flex items-center">
                <FiCheckCircle className="text-green-500 mr-2" />
                <p className="text-sm text-green-700">{success}</p>
              </div>
            </div>
          )}
        </div>

        {/* Domain List */}
        <div className="px-6 py-4">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Your Domains</h3>
          
          {customDomains.length > 0 ? (
            <div className="overflow-hidden border border-gray-200 rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Domain
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      SSL
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {customDomains.map((d) => (
                    <tr key={d._id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="text-sm font-medium text-gray-900">{d.customDomain}</span>
                          <button 
                            onClick={() => openDomainLink(d.customDomain)}
                            className="ml-2 text-gray-400 hover:text-blue-500"
                            title="Visit domain"
                          >
                            <FiExternalLink size={14} />
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getStatusIcon(d.status)}
                          <span className="ml-2 text-sm text-gray-500 capitalize">{d.status}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getStatusIcon(d.sslStatus)}
                          <span className="ml-2 text-sm text-gray-500 capitalize">{d.sslStatus}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          {d.status === 'pending' && (
                            <button
                              onClick={() => verifyDomain(d._id)}
                              disabled={loading.verify === d._id}
                              className="text-blue-600 hover:text-blue-900 flex items-center"
                            >
                              {loading.verify === d._id ? (
                                <FiRefreshCw className="animate-spin mr-1" />
                              ) : (
                                <FiCheckCircle className="mr-1" />
                              )}
                              Verify
                            </button>
                          )}
                          <button
                            onClick={() => deleteDomain(d._id)}
                            disabled={loading.delete === d._id}
                            className="text-red-600 hover:text-red-900 flex items-center"
                          >
                            {loading.delete === d._id ? (
                              <FiRefreshCw className="animate-spin mr-1" />
                            ) : (
                              <FiTrash2 className="mr-1" />
                            )}
                            Remove
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No domains added</h3>
              <p className="mt-1 text-sm text-gray-500">Add your first domain to get started.</p>
            </div>
          )}
        </div>

        {/* Setup Instructions */}
        <div className="bg-blue-50 px-6 py-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-blue-800 mb-2">Setup Instructions</h4>
          <ol className="list-decimal pl-5 space-y-1 text-sm text-blue-700">
            <li>Add your domain above</li>
            <li>
              Create a CNAME record in your DNS settings pointing to 
              <code className="bg-blue-100 px-1.5 py-0.5 rounded mx-1 font-mono">{`${import.meta.env.VITE_APP_FRONTEND_API_URL}/${shop[0]?.shopUsername}`}</code>
            </li>
            <li>Click "Verify" in your domain list</li>
            <li>Wait for SSL certificate to be generated (may take a few minutes)</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default CustomDomainSettings;
