import { useEffect, useState } from "react";
import AdminNavBar from "../components/AdminNavBar";

interface ProductSales {
  name: string;
  type: string;
  price: number;
  totalSold: number;
  totalProductIncome: number;
}

type TimePeriod = "weekly" | "monthly" | "annual";

interface DailySales {
  date: string;
  sales: number;
  transactions: number;
}

interface WeeklySales {
  week: number;
  sales: number;
  transactions: number;
}

interface MonthlySales {
  month: string;
  monthNumber: number;
  sales: number;
  transactions: number;
}

// Union type for all possible sales data items
type SalesDataItem = DailySales | WeeklySales | MonthlySales;

const SalesPage = () => {
  const [sales, setSales] = useState<{ products: Record<string, ProductSales>; Total: number } | null>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [best, setBest] = useState<ProductSales | null>(null);
  const [weeklyData, setWeeklyData] = useState<DailySales[]>([]);
  const [monthlyData, setMonthlyData] = useState<WeeklySales[]>([]);
  const [annualData, setAnnualData] = useState<MonthlySales[]>([]);
  const [activePeriod, setActivePeriod] = useState<TimePeriod>("weekly");
  const [loading, setLoading] = useState({
    sales: false,
    transactions: false,
    best: false,
    weekly: false,
    monthly: false,
    annual: false,
  });
  const [error, setError] = useState<string | null>(null);

  // Type guard functions
  const isDailySales = (item: SalesDataItem): item is DailySales => {
    return (item as DailySales).date !== undefined;
  };

  const isWeeklySales = (item: SalesDataItem): item is WeeklySales => {
    return (item as WeeklySales).week !== undefined;
  };

  const isMonthlySales = (item: SalesDataItem): item is MonthlySales => {
    return (item as MonthlySales).month !== undefined;
  };

  const getItemLabel = (item: SalesDataItem) => {
    if (isDailySales(item)) {
      return item.date;
    } else if (isWeeklySales(item)) {
      return `Week ${item.week}`;
    } else if (isMonthlySales(item)) {
      return item.month;
    }
    return "";
  };

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(prev => ({ ...prev, sales: true, transactions: true, best: true, weekly: true, monthly: true, annual: true }));
        const token = localStorage.getItem("token");
        const [
          salesRes, 
          transactionsRes, 
          bestRes,
          weeklyRes,
          monthlyRes,
          annualRes
        ] = await Promise.all([
          fetch("http://localhost:5000/sales", {
              headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
              }
          }),
          fetch("http://localhost:5000/transactions",  {
              headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
              }
          }),
          fetch("http://localhost:5000/best-selling",  {
              headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
              }
          }),
          fetch("http://localhost:5000/sales/weekly",  {
              headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
              }
          }),
          fetch("http://localhost:5000/sales/monthly",  {
              headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
              }
          }),
          fetch("http://localhost:5000/sales/annual",  {
              headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
              }
          })
        ]);

        if (!salesRes.ok) throw new Error("Failed to fetch sales");
        if (!transactionsRes.ok) throw new Error("Failed to fetch transactions");
        if (!bestRes.ok) throw new Error("Failed to fetch best-selling product");
        if (!weeklyRes.ok) throw new Error("Failed to fetch weekly data");
        if (!monthlyRes.ok) throw new Error("Failed to fetch monthly data");
        if (!annualRes.ok) throw new Error("Failed to fetch annual data");

        setSales(await salesRes.json());
        setTransactions(await transactionsRes.json());
        setBest(await bestRes.json());
        
        const weeklyJson = await weeklyRes.json();
        setWeeklyData(weeklyJson.success && Array.isArray(weeklyJson.data) ? weeklyJson.data : []);
        
        const monthlyJson = await monthlyRes.json();
        setMonthlyData(monthlyJson.success && Array.isArray(monthlyJson.data) ? monthlyJson.data : []);
        
        const annualJson = await annualRes.json();
        setAnnualData(annualJson.success && Array.isArray(annualJson.data) ? annualJson.data : []);

      } catch (err: any) {
        setError(err.message);
        setWeeklyData([]);
        setMonthlyData([]);
        setAnnualData([]);
      } finally {
        setLoading({
          sales: false,
          transactions: false,
          best: false,
          weekly: false,
          monthly: false,
          annual: false,
        });
      }
    };

    fetchAllData();
  }, []);

  function getProductType(type: number): string {
    switch (type) {
      case 1:
        return "Crop";
      case 2:
        return "Poultry";
      default:
        return "Other";
    }
  }

  const renderSalesTable = () => {
    const data = activePeriod === "weekly" ? weeklyData : 
                 activePeriod === "monthly" ? monthlyData : 
                 annualData;

    if (loading.weekly || loading.monthly || loading.annual) {
      return (
        <div className="flex justify-center py-8">
          <p>Loading sales data...</p>
        </div>
      );
    }

    if (!data || data.length === 0) {
      return <p>No sales data available for this period</p>;
    }

    return (
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {activePeriod === "weekly" ? "Date" : 
                 activePeriod === "monthly" ? "Week" : "Month"}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sales (₱)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Transactions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((item, index) => (
              <tr key={index}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {getItemLabel(item)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  ₱{item.sales.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {item.transactions}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-gray-50">
            <tr>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Total</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                ₱{data.reduce((sum, item) => sum + item.sales, 0).toFixed(2)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                {data.reduce((sum, item) => sum + item.transactions, 0)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    );
  };

  return (
    <>
      <AdminNavBar />
      <div className="pt-20 px-6 pb-12">
        {error && <p className="text-red-500">{error}</p>}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="flex flex-col items-center justify-center bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Total Sales</h2>
            <h1 className="text-2xl font-bold text-green-600">
              ₱{sales?.Total?.toFixed(2) ?? "0.00"}
            </h1>
            <p className="text-sm text-gray-500 mt-1">All time</p>
          </div>

          <div className="flex flex-col items-center justify-center bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Transactions</h2>
            <h1 className="text-2xl font-bold text-green-600">
              {transactions.length}
            </h1>
            <p className="text-sm text-gray-500 mt-1">Total orders</p>
          </div>

          <div className="flex flex-col items-center justify-center bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Best Selling</h2>
            {best ? (
              <>
                <h3 className="text-lg font-semibold">{best.name}</h3>
                <p className="text-green-600 font-bold text-xl">
                  ₱{best.totalProductIncome.toFixed(2)}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {best.totalSold} units sold
                </p>
              </>
            ) : (
              <p className="text-gray-500">Loading...</p>
            )}
          </div>
        </div>

        {/* Product Sales List */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-orange-500 mb-6">Product Sales</h2>

            {loading.sales ? (
              <div className="flex justify-center py-8">
                <p>Loading product sales data...</p>
              </div>
            ) : sales ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sold</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Income</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {Object.values(sales.products).map((product, idx) => (
                      <tr key={idx}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getProductType(Number(product.type))}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₱{product.price.toFixed(2)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.totalSold}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                          ₱{product.totalProductIncome.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>No sales data available</p>
            )}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-xl shadow-md mt-8 overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Transactions</h2>
            {loading.transactions ? (
              <div className="flex justify-center py-8">
                <p>Loading transactions...</p>
              </div>
            ) : transactions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {transactions.slice(0, 10).map((transaction, idx) => (
                      <tr key={idx}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{transaction.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{transaction.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{transaction.customer}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₱{transaction.amount}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            transaction.status === "Completed"
                              ? "bg-green-100 text-green-800"
                              : transaction.status === "Pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : transaction.status === "Refunded"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-red-100 text-red-800"
                          }`}>
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>No transactions available</p>
            )}
          </div>
        </div>

        {/* Time Period Selector */}
        <div className="flex mt-8 mb-6 gap-3 bg-white rounded-lg shadow-sm p-1">
          <button
            className={`flex-1 py-2 px-4 rounded-md ${activePeriod === "weekly" ? "bg-orange-500 text-white" : "text-gray-600"}`}
            onClick={() => setActivePeriod("weekly")}
          >
            Weekly
          </button>
          <button
            className={`flex-1 py-2 px-4 rounded-md ${activePeriod === "monthly" ? "bg-orange-500 text-white" : "text-gray-600"}`}
            onClick={() => setActivePeriod("monthly")}
          >
            Monthly
          </button>
          <button
            className={`flex-1 py-2 px-4 rounded-md ${activePeriod === "annual" ? "bg-orange-500 text-white" : "text-gray-600"}`}
            onClick={() => setActivePeriod("annual")}
          >
            Annual
          </button>
        </div>

        {/* Sales Data Table */}
        <div className="bg-white rounded-xl shadow-md mb-8">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {activePeriod.charAt(0).toUpperCase() + activePeriod.slice(1)} Sales Report
            </h2>
            {renderSalesTable()}
          </div>
        </div>
      </div>
    </>
  );
};

export default SalesPage;