# Project Context

## File: frontend/my-app/app/dashboard/alerts/loading.tsx

### frontend.my-app.app.dashboard.alerts.loading.AlertsLoading (lines 3-32)
```tsx
function AlertsLoading() {
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12 mt-4 md:mt-0">
      <div className="mb-6 md:mb-8 border-b border-zinc-800/80 pb-6 space-y-3">
        <Skeleton className="h-10 w-48 bg-zinc-800/80" />
        <Skeleton className="h-5 w-full max-w-[400px] bg-zinc-800/80" />
      </div>

      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex flex-col sm:flex-row gap-4 p-5 rounded-2xl border border-zinc-800 bg-zinc-900/50">
            <Skeleton className="hidden sm:block w-12 h-12 bg-zinc-800/80 rounded-xl shrink-0" />
            <div className="flex-1 space-y-4 sm:space-y-3">
               <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                 <Skeleton className="h-5 w-16 bg-zinc-800/80 rounded" />
                 <Skeleton className="h-6 w-[80%] sm:w-64 bg-zinc-800/80" />
               </div>
               <div className="flex items-center gap-4">
                 <Skeleton className="h-6 w-32 bg-zinc-800/80 rounded-md" />
                 <Skeleton className="h-5 w-20 bg-zinc-800/80 rounded-md" />
               </div>
               <Skeleton className="h-7 w-full max-w-[300px] bg-zinc-800/80 rounded" />
            </div>
            <Skeleton className="h-11 w-full sm:w-36 bg-zinc-800/80 rounded-xl mt-4 sm:mt-0 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
```

## File: frontend/my-app/app/dashboard/alerts/page.tsx

### frontend.my-app.app.dashboard.alerts.page.getSeverityIcon (lines 10-17)
```tsx
const getSeverityIcon = (severity: string) => {
  switch ((severity || "").toUpperCase()) {
    case "CRITICAL": return <ShieldAlert className="w-5 h-5 text-red-500" />;
    case "HIGH": 
    case "MEDIUM": return <AlertTriangle className="w-5 h-5 text-amber-500" />;
    default: return <Info className="w-5 h-5 text-zinc-500" />;
  }
};
```

### frontend.my-app.app.dashboard.alerts.page.getSeverityColor (lines 19-26)
```tsx
const getSeverityColor = (severity: string) => {
  switch ((severity || "").toUpperCase()) {
    case "CRITICAL": return "text-red-500 border-red-500/30 bg-red-500/10";
    case "HIGH": 
    case "MEDIUM": return "text-amber-500 border-amber-500/30 bg-amber-500/10";
    default: return "text-zinc-400 border-zinc-500/30 bg-zinc-500/10";
  }
};
```

### frontend.my-app.app.dashboard.alerts.page.timeAgo (lines 28-33)
```tsx
const timeAgo = (dateStr: string) => {
  const diffMins = Math.floor((Date.now() - new Date(dateStr).getTime()) / 60000);
  if (diffMins < 60) return `${diffMins || 1}m ago`;
  if (diffMins < 1440) return `${Math.floor(diffMins/60)}h ago`;
  return `${Math.floor(diffMins/1440)}d ago`;
};
```

### frontend.my-app.app.dashboard.alerts.page.AlertsPage (lines 35-219)
```tsx
function AlertsPage() {
  const router = useRouter();
  const [alerts, setAlerts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [reviewedIds, setReviewedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Load local 'reviewed' states since backend doesn't explicitly have a PATCH endpoint for findings
    try {
      const saved = localStorage.getItem("reviewedAlerts");
      if (saved) setReviewedIds(new Set(JSON.parse(saved)));
    } catch(e) {}

    const fetchAlerts = async () => {
      const token = Cookies.get("token");
      if (!token) return router.push("/login");

      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
        
        // 1. Fetch available sites
        const sitesRes = await fetch(`${API_URL}/sites`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (!sitesRes.ok) return;
        const sites = await sitesRes.json();
        
        let allFindings: any[] = [];
        
        // 2. Map all sites concurrently to fetch full scan arrays
        await Promise.all(
          sites.map(async (site: any) => {
             const scansRes = await fetch(`${API_URL}/sites/${site.id}/scans`, {
                headers: { Authorization: `Bearer ${token}` }
             });
             
             if (scansRes.ok) {
                 const scans = await scansRes.json();
                 scans.forEach((scan: any) => {
                    if (scan.findings) {
                       scan.findings.forEach((finding: any) => {
                           if (finding.isNew) {
                               let derivedHostname = site.url;
                               try { derivedHostname = new URL(site.url).hostname; } catch(e) {}

                               allFindings.push({
                                  ...finding,
                                  siteUrl: derivedHostname,
                                  scanDate: scan.createdAt
                               });
                           }
                       });
                    }
                 });
             }
          })
        );
        
        // 3. Sort completely natively in memory
        allFindings.sort((a, b) => new Date(b.scanDate).getTime() - new Date(a.scanDate).getTime());
        setAlerts(allFindings);

      } catch (err) {
        console.error("Failed fetching alerts:", err);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchAlerts();
  }, [router]);

  const toggleReview = (id: string) => {
    setReviewedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      localStorage.setItem("reviewedAlerts", JSON.stringify(Array.from(newSet)));
      return newSet;
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
        <span className="text-zinc-500 font-medium">Aggregating cross-site analytics...</span>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-500 pb-12">
      <div className="mb-8 border-b border-zinc-800/80 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Threat Alerts</h1>
        <p className="text-zinc-400 text-sm md:text-base">
          Stream tracking all newly detected vulnerabilities actively appearing across your infrastructure baselines.
        </p>
      </div>

      {alerts.length === 0 ? (
        <div className="min-h-[40vh] border border-emerald-500/20 bg-emerald-500/5 rounded-3xl flex flex-col items-center justify-center text-center p-8 mt-12 shadow-xl shadow-emerald-900/10">
          <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6 shadow-inner">
            <ShieldCheck className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-zinc-100 mb-2 tracking-tight">System All Clear</h2>
          <p className="text-zinc-400 max-w-md">No newly discovered vulnerabilities are currently active. Scanning modules are operating continuously in the background.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert) => {
            const isReviewed = reviewedIds.has(alert.id);
            const severityStyle = getSeverityColor(alert.severity);

            return (
              <div 
                key={alert.id}
                className={`flex flex-col sm:flex-row gap-4 p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                  isReviewed 
                    ? 'border-zinc-800 bg-zinc-900/30 opacity-60 grayscale-[0.8]' 
                    : 'border-zinc-700/60 bg-zinc-900 hover:border-zinc-500 shadow-md'
                }`}
              >
                {/* Active side color marker */}
                {!isReviewed && (
                   <div className={`absolute left-0 top-0 bottom-0 w-1 ${alert.severity === 'CRITICAL' ? 'bg-red-500' : 'bg-amber-500'}`} />
                )}

                <div className="hidden sm:flex items-center justify-center w-12 h-12 bg-zinc-950 rounded-xl border border-zinc-800 text-zinc-500 shrink-0">
                  {getSeverityIcon(alert.severity)}
                </div>

                <div className="flex-1 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 justify-between">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className={`font-medium tracking-wide border px-2 py-0.5 rounded-sm ${severityStyle}`}>
                         {alert.severity || "INFO"}
                      </Badge>
                      <h3 className="font-semibold text-zinc-100 sm:text-lg tracking-tight">
                         {alert.type || alert.title || "Uncategorized Threat"}
                      </h3>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs font-medium text-zinc-500">
                      <span className="flex items-center gap-1.5 bg-zinc-950 px-2 py-1 rounded-md border border-zinc-800/80">
                         <Globe className="w-3.5 h-3.5" />
                         {alert.siteUrl}
                      </span>
                      <span className="flex items-center gap-1">
                         <Clock className="w-3.5 h-3.5" />
                         {timeAgo(alert.scanDate)}
                      </span>
                    </div>
                  </div>
                  
                  {alert.location && (
                    <p className="text-sm font-mono text-zinc-400 break-all bg-black/40 px-3 py-1.5 rounded border border-zinc-800/50 inline-block">
                      {alert.location}
                    </p>
                  )}
                </div>

                <div className="mt-4 sm:mt-0 flex items-center shrink-0">
                  <Button
                    onClick={() => toggleReview(alert.id)}
                    variant={isReviewed ? "outline" : "secondary"}
                    className={`h-11 w-full sm:w-auto px-6 rounded-xl font-medium gap-2 transition-colors ${
                      isReviewed 
                        ? 'border-zinc-700 bg-transparent text-zinc-400 hover:text-zinc-200 focus-visible:ring-0' 
                        : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-100 focus-visible:ring-0'
                    }`}
                  >
                    <CheckCircle2 className={`w-4 h-4 ${isReviewed ? 'text-emerald-500' : 'text-zinc-400'}`} />
                    {isReviewed ? "Reviewed" : "Mark as reviewed"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
```

## File: frontend/my-app/app/dashboard/error.tsx

### frontend.my-app.app.dashboard.error.DashboardError (lines 3-5)
```tsx
function DashboardError({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) {
  return <RouteError error={error} reset={reset} />;
}
```

## File: frontend/my-app/app/dashboard/layout.tsx

### frontend.my-app.app.dashboard.layout.DashboardLayout (lines 9-82)
```tsx
function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navLinks = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Sites", href: "/dashboard/sites", icon: Globe },
    { name: "Alerts", href: "/dashboard/alerts", icon: Bell },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-50">
      {/* Sidebar - Fixed width 240px, zinc-900 background */}
      <aside className="w-[240px] flex-shrink-0 bg-zinc-900 border-r border-zinc-800 flex flex-col hidden md:flex h-screen sticky top-0">
        
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-zinc-800/50 shrink-0">
          <Link href="/dashboard" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-semibold text-zinc-100 tracking-tight text-lg">SecureSaaS</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50"
                }`}
              >
                <item.icon className={`w-4 h-4 ${isActive ? "text-primary" : "text-zinc-500"}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User Avatar */}
        <div className="p-4 border-t border-zinc-800/50 shrink-0">
          <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-zinc-800/50 transition-colors text-left">
            <Avatar className="w-9 h-9 border border-zinc-700">
              <AvatarImage src="https://github.com/shadcn.png" alt="@user" />
              <AvatarFallback className="bg-zinc-800 text-xs">US</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-zinc-200">User Account</span>
              <span className="text-xs text-zinc-500">user@example.com</span>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        <div className="flex-1 p-[24px]">
          {children}
        </div>
      </main>
    </div>
  );
}
```

## File: frontend/my-app/app/dashboard/loading.tsx

### frontend.my-app.app.dashboard.loading.DashboardLoading (lines 4-63)
```tsx
function DashboardLoading() {
  return (
    <div className="max-w-6xl mx-auto space-y-6 mt-4 md:mt-0">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row gap-6 md:items-end justify-between bg-zinc-900/50 p-6 md:p-8 rounded-2xl border border-zinc-800/60 shadow-lg">
        <div className="space-y-4">
          <Skeleton className="h-5 w-40 bg-zinc-800/80" />
          <Skeleton className="h-20 w-48 bg-zinc-800/80" />
          <Skeleton className="h-4 w-60 bg-zinc-800/80" />
        </div>
        <div className="space-y-3 flex flex-col md:items-end w-full md:w-auto mt-4 md:mt-0">
          <Skeleton className="h-6 w-32 bg-zinc-800/80 ml-auto" />
          <Skeleton className="h-4 w-28 bg-zinc-800/80 ml-auto" />
          <Skeleton className="h-4 w-40 bg-zinc-800/80 ml-auto" />
        </div>
      </div>

      {/* 3 Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="bg-zinc-900 border-zinc-800/80 shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <Skeleton className="h-5 w-24 bg-zinc-800/80" />
              <Skeleton className="h-4 w-4 bg-zinc-800/80 rounded" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-10 w-16 bg-zinc-800/80 mb-2 mt-2" />
              <Skeleton className="h-4 w-32 bg-zinc-800/80" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Table */}
      <div className="space-y-4">
        <div className="flex justify-between">
           <Skeleton className="h-7 w-32 bg-zinc-800/80" />
        </div>
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900 overflow-hidden shadow-sm">
          <div className="bg-zinc-900/50 hidden md:flex space-x-4 p-4 border-b border-zinc-800/80">
             <Skeleton className="h-5 flex-1 bg-zinc-800/80" />
             <Skeleton className="h-5 flex-1 bg-zinc-800/80" />
             <Skeleton className="h-5 flex-1 bg-zinc-800/80" />
             <Skeleton className="h-5 flex-1 bg-zinc-800/80" />
          </div>
          <div className="divide-y divide-zinc-800/50">
            {[...Array(3)].map((_, i) => (
               <div key={i} className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 p-4 md:items-center">
                 <Skeleton className="h-5 md:flex-1 bg-zinc-800/50" />
                 <Skeleton className="h-5 md:flex-1 bg-zinc-800/50" />
                 <Skeleton className="h-5 md:flex-1 bg-zinc-800/50" />
                 <Skeleton className="h-6 w-24 ml-auto md:ml-0 md:flex-1 bg-zinc-800/50 rounded-full" />
               </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
```

## File: frontend/my-app/app/dashboard/page.tsx

### frontend.my-app.app.dashboard.page.DashboardOverviewPage (lines 19-301)
```tsx
function DashboardOverviewPage() {
  const router = useRouter();
  const [sites, setSites] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSites = async () => {
      const token = Cookies.get("token");
      if (!token) {
        router.push("/login");
        return;
      }
      
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
        const res = await fetch(`${API_URL}/sites`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (res.ok) {
          const data = await res.json();
          setSites(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchSites();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  // ---- Dynamic Dashboard Calculations ----
  let criticalCount = 0;
  let warningCount = 0;
  let totalScore = 0;
  let scansWithScore = 0;
  let latestScans: any[] = [];
  let lastScannedDate: any = null;
  let mainDomain = sites.length > 0 ? new URL(sites[0].url).hostname : "No sites added yet";

  sites.forEach(site => {
    // Determine the freshest site available for the top display
    const siteDate = new Date(site.createdAt);
    if (!lastScannedDate || siteDate > lastScannedDate) {
      if (site.url) {
        try { mainDomain = new URL(site.url).hostname; } 
        catch { mainDomain = site.url; }
      }
    }
    
    if (site.scans && site.scans.length > 0) {
      const latest = site.scans[0];
      
      const scanDate = new Date(latest.createdAt || site.createdAt);
      if (!lastScannedDate || scanDate > lastScannedDate) {
        lastScannedDate = scanDate;
      }

      let scanCriticals = 0;
      let scanWarnings = 0;

      if (latest.findings) {
        latest.findings.forEach((f: any) => {
          const sev = (f.severity || "").toUpperCase();
          if (sev === "CRITICAL") { criticalCount++; scanCriticals++; }
          if (sev === "HIGH" || sev === "MEDIUM") { warningCount++; scanWarnings++; }
        });
      }

      // Calculate score if not returned explicitly by the worker yet
      const calcScore = latest.score ?? Math.max(0, 100 - (scanCriticals * 20) - (scanWarnings * 10));
      latest.computedScore = calcScore;
      
      if (latest.status !== "PENDING") {
        totalScore += calcScore;
        scansWithScore++;
      }

      // Status mapping
      let derivedStatus = latest.status || "Completed";
      let statusColor = "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
      
      if (latest.status === "PENDING") {
        derivedStatus = "Scanning";
        statusColor = "bg-blue-500/10 text-blue-400 border-blue-500/20 animate-pulse";
      } else if (scanCriticals > 0) {
        derivedStatus = "Critical";
        statusColor = "bg-red-500/10 text-red-500 border-red-500/20";
      } else if (scanWarnings > 0) {
        derivedStatus = "Warnings";
        statusColor = "bg-amber-500/10 text-amber-500 border-amber-500/20";
      } else {
        derivedStatus = "Clean";
        statusColor = "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      }

      const formattedDate = new Date(latest.createdAt).toLocaleDateString(undefined, {
        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
      });

      latestScans.push({
        ...latest,
        siteUrl: site.url,
        formattedDate,
        derivedScore: calcScore,
        derivedStatus,
        statusColor,
        newFindingsCount: (latest.findings || []).filter((f: any) => f.isNew).length
      });
    }
  });

  // Sort latestScans strictly by date descending
  latestScans.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const avgScore = scansWithScore > 0 ? Math.round(totalScore / scansWithScore) : 100;
  
  let lastScannedText = "Never";
  if (lastScannedDate) {
    const diffMins = Math.floor((Date.now() - lastScannedDate.getTime()) / 60000);
    if (diffMins < 60) lastScannedText = `${diffMins || 1} mins ago`;
    else if (diffMins < 1440) lastScannedText = `${Math.floor(diffMins/60)} hours ago`;
    else lastScannedText = `${Math.floor(diffMins/1440)} days ago`;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-500">
      
      {/* Top Header - Health Score & Site Info */}
      <div className="flex flex-col md:flex-row gap-6 md:items-end md:justify-between bg-zinc-900/50 p-6 md:p-8 rounded-2xl border border-zinc-800/60 shadow-lg">
        <div>
          <h1 className="text-sm font-medium text-zinc-400 mb-1 flex items-center gap-2 uppercase tracking-widest">
            Security Health Score
          </h1>
          <div className="flex items-baseline gap-2 mt-2">
            <span className={`text-6xl md:text-7xl font-bold tracking-tighter ${avgScore >= 90 ? 'text-emerald-400' : avgScore >= 70 ? 'text-amber-400' : 'text-red-400'}`}>
              {avgScore}
            </span>
            <span className="text-xl font-medium text-zinc-500">/ 100</span>
          </div>
          <p className="text-sm text-zinc-400 mt-4 flex items-center gap-2">
            <ShieldCheck className={`w-4 h-4 ${avgScore >= 90 ? 'text-emerald-500' : 'text-zinc-500'}`} />
            {avgScore >= 90 ? "Your infrastructure is looking healthy." : "Attention needed on primary infrastructure."}
          </p>
        </div>

        <div className="flex flex-col gap-1 md:text-right border-t border-zinc-800 pt-4 md:border-none md:pt-0">
          <div className="flex items-center gap-2 md:justify-end text-lg font-medium text-zinc-200">
            <Globe className="w-4 h-4 text-zinc-500" />
            {mainDomain}
          </div>
          <div className="text-sm text-zinc-500 flex items-center gap-2 md:justify-end">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Active Monitoring
          </div>
          <div className="text-xs text-zinc-600 mt-1">Last scanned {lastScannedText}</div>
        </div>
      </div>

      {/* 3 Stat Cards Segment */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-zinc-900 border-zinc-800/80 shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Critical Issues</CardTitle>
            <AlertCircle className="w-4 h-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-zinc-100">{criticalCount}</div>
            <p className={`text-xs mt-1 font-medium ${criticalCount === 0 ? 'text-emerald-500' : 'text-red-500'}`}>
              {criticalCount === 0 ? "Zero critical risks!" : "Immediate fix required"}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800/80 shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Warnings</CardTitle>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-zinc-100">{warningCount}</div>
            <p className="text-xs text-zinc-500 mt-1 font-medium">Accumulated minor risks</p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800/80 shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Sites Monitored</CardTitle>
            <Globe className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-zinc-100">{sites.length}</div>
            <p className="text-xs text-zinc-500 mt-1 font-medium">Available endpoints</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Scans Table */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-zinc-200 tracking-tight">Recent Scans</h2>
          {sites.length === 0 && (
            <Link href="/onboarding" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
              Add a site <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
        
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900 overflow-hidden shadow-sm">
          <Table>
            <TableHeader className="bg-zinc-900/50">
              <TableRow className="border-zinc-800/80 hover:bg-transparent">
                <TableHead className="w-[200px] text-zinc-400 font-medium">Date</TableHead>
                <TableHead className="text-zinc-400 font-medium">Website</TableHead>
                <TableHead className="text-zinc-400 font-medium">Score</TableHead>
                <TableHead className="text-zinc-400 font-medium">New Findings</TableHead>
                <TableHead className="text-right text-zinc-400 font-medium pr-6">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {latestScans.length === 0 ? (
                <TableRow className="border-zinc-800/50 hover:bg-zinc-800/30">
                  <TableCell colSpan={4} className="text-center py-8 text-zinc-500">
                    No scans available yet.
                  </TableCell>
                </TableRow>
              ) : (
                latestScans.map((scan) => (
                  <TableRow 
                    key={scan.id} 
                    className="border-zinc-800/50 hover:bg-zinc-800/30 transition-colors cursor-pointer"
                    onClick={() => router.push(`/dashboard/scans/${scan.id}`)}
                  >
                 
                    <TableCell className="font-medium text-zinc-300 py-4">{scan.formattedDate}</TableCell>
                    <TableCell className="font-medium text-zinc-300 py-4">{scan.siteUrl}</TableCell>
                    <TableCell>
                      {scan.status === "PENDING" ? (
                        <span className="text-zinc-500 font-mono">--</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <div className={`h-1.5 w-1.5 rounded-full ${scan.derivedScore >= 90 ? 'bg-emerald-500' : scan.derivedScore >= 70 ? 'bg-amber-500' : 'bg-red-500'}`} />
                          <span className="text-zinc-200">{scan.derivedScore}</span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-zinc-400">
                      {scan.newFindingsCount > 0 ? (
                        <span className="flex items-center gap-1.5 font-medium text-amber-500">
                          {scan.newFindingsCount} new
                        </span>
                      ) : (
                        "None newly found"
                      )}
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Badge variant="outline" className={`font-normal tracking-wide ${scan.statusColor}`}>
                        {scan.derivedStatus}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
```

## File: frontend/my-app/app/dashboard/scans/[id]/loading.tsx

### frontend.my-app.app.dashboard.scans.[id].loading.ScanResultsLoading (lines 3-38)
```tsx
function ScanResultsLoading() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 mt-4 md:mt-0">
      <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between bg-zinc-900/40 p-6 md:p-8 rounded-2xl border border-zinc-800/50 shadow-sm">
        <div className="space-y-5 w-full md:w-auto">
          <Skeleton className="h-5 w-32 bg-zinc-800/80" />
          <div className="space-y-3">
            <Skeleton className="h-9 w-[80%] sm:w-72 bg-zinc-800/80" />
            <Skeleton className="h-5 w-[60%] sm:w-56 bg-zinc-800/80" />
          </div>
        </div>
        <Skeleton className="w-32 h-32 rounded-2xl bg-zinc-800/80 shrink-0 mx-auto md:mx-0" />
      </div>

      <div className="space-y-6 mt-10">
        <div className="space-y-4">
          <Skeleton className="h-8 w-48 bg-zinc-800/80 border-b border-zinc-800 pb-2 mb-2" />
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
               <Skeleton key={i} className="h-[76px] w-full bg-zinc-900/80 border border-zinc-800 rounded-xl" />
            ))}
          </div>
        </div>
        
        <div className="space-y-4 mt-8">
          <Skeleton className="h-8 w-36 bg-zinc-800/80 border-b border-zinc-800 pb-2 mb-2" />
          <div className="space-y-4">
            {[...Array(2)].map((_, i) => (
               <Skeleton key={i} className="h-[76px] w-full bg-zinc-900/80 border border-zinc-800 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
```

## File: frontend/my-app/app/dashboard/scans/[id]/page.tsx

### frontend.my-app.app.dashboard.scans.[id].page.getSeverityStyles (lines 17-25)
```tsx
const getSeverityStyles = (severity: string) => {
  switch ((severity || "").toUpperCase()) {
    case "CRITICAL": return "bg-red-500 hover:bg-red-600 text-white border-transparent";
    case "HIGH": 
    case "MEDIUM": return "bg-amber-500 hover:bg-amber-600 text-white border-transparent";
    case "LOW": return "bg-zinc-500 hover:bg-zinc-600 text-white border-transparent";
    default: return "bg-zinc-800 hover:bg-zinc-700 text-white border-transparent";
  }
};
```

### frontend.my-app.app.dashboard.scans.[id].page.ScanResultsPage (lines 27-335)
```tsx
function ScanResultsPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const [scan, setScan] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let pollingTimer: NodeJS.Timeout;

    const fetchScanDetails = async () => {
      const token = Cookies.get("token");
      if (!token) return router.push("/login");
      
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
        const res = await fetch(`${API_URL}/scans/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (res.ok) {
          const data = await res.json();
          setScan(data);
          
          // Poll if the background worker hasn't finished creating findings
          if (data.status === "PENDING") {
             pollingTimer = setTimeout(fetchScanDetails, 2500);
          }
        }
      } catch (e) {
        console.error("Error fetching scan details", e);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchScanDetails();
    
    return () => clearTimeout(pollingTimer);
  }, [id, router]);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col gap-4 items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
        <p className="text-zinc-500">Retrieving scan data...</p>
      </div>
    );
  }

  if (!scan) {
    return (
      <div className="min-h-[50vh] flex flex-col gap-4 items-center justify-center">
        <ShieldAlert className="w-12 h-12 text-zinc-600" />
        <h2 className="text-xl text-zinc-300">Scan not found</h2>
        <Link href="/dashboard" className="text-primary hover:underline">Return to dashboard</Link>
      </div>
    );
  }

  const findings = scan.findings || [];
  const criticals = findings.filter((f: any) => (f.severity || "").toUpperCase() === "CRITICAL");
  const warnings = findings.filter((f: any) => {
    const s = (f.severity || "").toUpperCase();
    return s === "HIGH" || s === "MEDIUM";
  });
  const infos = findings.filter((f: any) => (f.severity || "").toUpperCase() === "LOW");

  // Format datetimes dynamically
  const formattedDate = new Date(scan.createdAt).toLocaleDateString(undefined, {
    month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  // Derived score computation
  const calcScore = scan.score ?? Math.max(0, 100 - (criticals.length * 20) - (warnings.length * 10));
  
  let chartColor = "#10b981"; // Emerald default
  if (calcScore < 70) chartColor = "#ef4444"; // Red
  else if (calcScore < 90) chartColor = "#f59e0b"; // Amber

  const chartData = [{ name: "Score", value: calcScore, fill: chartColor }];
  const mainDomain = scan.site ? (new URL(scan.site.url).hostname || scan.site.url) : "Unknown Endoint";

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-500 pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between bg-zinc-900/40 p-6 md:p-8 rounded-2xl border border-zinc-800/50 shadow-sm relative overflow-hidden">
        {/* Subtle glow effect behind score chart */}
        <div className={`absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 blur-3xl rounded-full pointer-events-none opacity-10`} style={{ backgroundColor: chartColor }} />
        
        <div className="space-y-5 z-10 w-full md:w-auto">
          <Link href="/dashboard" className="text-zinc-500 hover:text-zinc-300 flex items-center gap-2 text-sm font-medium transition-colors w-fit">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex flex-wrap items-center gap-3">
              Scan Summary
              {scan.status === "PENDING" ? (
                <Badge variant="outline" className="text-blue-400 border-blue-500/20 font-mono text-xs font-normal bg-blue-500/10 animate-pulse">
                  SCAN IN PROGRESS
                </Badge>
              ) : (
                <Badge variant="outline" className="text-zinc-400 border-zinc-700 font-mono text-xs font-normal bg-zinc-950">
                  {scan.id.substring(0, 16)}...
                </Badge>
              )}
            </h1>
            <p className="text-zinc-400 mt-2 text-base font-medium flex items-center gap-2 flex-wrap">
              <span className="text-zinc-300 font-medium break-all">{mainDomain}</span>
              <span className="text-zinc-600">•</span>
              <span className="text-sm">{formattedDate}</span>
            </p>
          </div>
        </div>

        {/* Dynamic RadiaiBar Score Ring powered by Recharts */}
        <div className="relative w-32 h-32 flex-shrink-0 bg-zinc-950/80 rounded-2xl border border-zinc-800 flex items-center justify-center shadow-xl z-10 mx-auto md:mx-0">
          <div className="absolute inset-0">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart 
                cx="50%" 
                cy="50%" 
                innerRadius="70%" 
                outerRadius="90%" 
                barSize={8} 
                data={chartData} 
                startAngle={90} 
                endAngle={-270}
              >
                <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                <RadialBar 
                  background={{ fill: '#27272a' }} // zinc-800
                  dataKey="value" 
                  cornerRadius={10}
                />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="relative z-10 flex flex-col items-center justify-center mt-1">
            {scan.status === "PENDING" ? (
               <Loader2 className="w-6 h-6 text-zinc-400 animate-spin" />
            ) : (
              <span className="text-4xl font-bold tracking-tighter text-white">{calcScore}</span>
            )}
          </div>
        </div>
      </div>

      {findings.length === 0 && scan.status !== "PENDING" && (
         <div className="text-center bg-zinc-900/40 border border-emerald-500/20 rounded-2xl p-12 mt-8">
            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-medium text-zinc-200 mb-2">No findings completely localized.</h3>
            <p className="text-zinc-500">Your site has passed this iteration with flying colors.</p>
         </div>
      )}

      {/* Findings Groups */}
      {findings.length > 0 && (
        <div className="space-y-6">
          
          {/* CRITICAL */}
          {criticals.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-zinc-200 border-b border-zinc-800 pb-3">
                <ShieldAlert className="w-5 h-5 text-red-500" />
                Critical Issues <span className="text-zinc-500 font-normal ml-1">({criticals.length})</span>
              </h3>
              <Accordion type="multiple" className="space-y-3">
                {criticals.map((finding: any) => (
                  <AccordionItem value={finding.id} key={finding.id} className="bg-zinc-900 border border-zinc-800 rounded-xl px-5 data-[state=open]:border-red-500/40 transition-colors shadow-sm overflow-hidden">
                    <AccordionTrigger className="hover:no-underline py-5 text-left transition-opacity hover:opacity-80">
                      <div className="flex items-start md:items-center gap-3 w-full pr-4 flex-col md:flex-row">
                        <div className="flex items-center gap-3">
                          <Badge className={`uppercase text-[10px] font-bold tracking-wider rounded-sm px-2 py-0.5 ${getSeverityStyles(finding.severity)}`}>
                            {finding.severity || "CRITICAL"}
                          </Badge>
                          <span className="font-medium text-zinc-100 text-base">{finding.type || "Identified Sub-task"}</span>
                        </div>
                        {finding.isNew && (
                          <Badge className="md:ml-auto bg-cyan-500 text-cyan-950 hover:bg-cyan-400 border-none rounded-full text-xs font-bold px-3 py-0.5 whitespace-nowrap">
                            NEW
                          </Badge>
                        )}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-zinc-400 pt-2 pb-6 space-y-6">
                      <div>
                        <h4 className="text-sm font-semibold text-zinc-300 mb-2 uppercase tracking-wide">Description</h4>
                        <p className="leading-relaxed text-[15px]">{finding.description || "No specific sub-description rendered by scanner."}</p>
                      </div>
                      {finding.location && (
                        <div className="bg-black/50 p-5 rounded-xl border border-red-500/20 shadow-inner">
                          <h4 className="text-sm font-semibold text-red-400 mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                            Location Detected
                          </h4>
                          <p className="leading-relaxed text-zinc-300 text-[15px] font-mono whitespace-pre-wrap break-all">{finding.location}</p>
                        </div>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          )}

          {/* WARNINGS */}
          {warnings.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-zinc-200 border-b border-zinc-800 pb-3">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Warnings <span className="text-zinc-500 font-normal ml-1">({warnings.length})</span>
              </h3>
              <Accordion type="multiple" className="space-y-3">
                {warnings.map((finding: any) => (
                  <AccordionItem value={finding.id} key={finding.id} className="bg-zinc-900 border border-zinc-800 rounded-xl px-5 data-[state=open]:border-amber-500/40 transition-colors shadow-sm overflow-hidden">
                    <AccordionTrigger className="hover:no-underline py-5 text-left transition-opacity hover:opacity-80">
                      <div className="flex items-start md:items-center gap-3 w-full pr-4 flex-col md:flex-row">
                        <div className="flex items-center gap-3">
                          <Badge className={`uppercase text-[10px] font-bold tracking-wider rounded-sm px-2 py-0.5 ${getSeverityStyles(finding.severity)}`}>
                            {finding.severity || "WARNING"}
                          </Badge>
                          <span className="font-medium text-zinc-100 text-base">{finding.type || "Identified Sub-task"}</span>
                        </div>
                        {finding.isNew && (
                          <Badge className="md:ml-auto bg-cyan-500 text-cyan-950 hover:bg-cyan-400 border-none rounded-full text-xs font-bold px-3 py-0.5 whitespace-nowrap">
                            NEW
                          </Badge>
                        )}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-zinc-400 pt-2 pb-6 space-y-6">
                      <div>
                        <h4 className="text-sm font-semibold text-zinc-300 mb-2 uppercase tracking-wide">Description</h4>
                        <p className="leading-relaxed text-[15px]">{finding.description || "No specific sub-description rendered by scanner."}</p>
                      </div>
                      {finding.location && (
                        <div className="bg-black/50 p-5 rounded-xl border border-amber-500/20 shadow-inner">
                          <h4 className="text-sm font-semibold text-amber-500 mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                            Location Detected
                          </h4>
                          <p className="leading-relaxed text-zinc-300 text-[15px] font-mono whitespace-pre-wrap break-all">{finding.location}</p>
                        </div>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          )}

          {/* INFO */}
          {infos.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-zinc-200 border-b border-zinc-800 pb-3">
                <Info className="w-5 h-5 text-zinc-500" />
                Informational <span className="text-zinc-500 font-normal ml-1">({infos.length})</span>
              </h3>
              <Accordion type="multiple" className="space-y-3">
                {infos.map((finding: any) => (
                  <AccordionItem value={finding.id} key={finding.id} className="bg-zinc-900 border border-zinc-800 rounded-xl px-5 data-[state=open]:border-zinc-500/40 transition-colors shadow-sm overflow-hidden">
                    <AccordionTrigger className="hover:no-underline py-5 text-left transition-opacity hover:opacity-80">
                      <div className="flex items-start md:items-center gap-3 w-full pr-4 flex-col md:flex-row">
                        <div className="flex items-center gap-3">
                          <Badge className={`uppercase text-[10px] font-bold tracking-wider rounded-sm px-2 py-0.5 ${getSeverityStyles(finding.severity)}`}>
                            {finding.severity || "INFO"}
                          </Badge>
                          <span className="font-medium text-zinc-100 text-base">{finding.type || "Identified Sub-task"}</span>
                        </div>
                        {finding.isNew && (
                          <Badge className="md:ml-auto bg-cyan-500 text-cyan-950 hover:bg-cyan-400 border-none rounded-full text-xs font-bold px-3 py-0.5 whitespace-nowrap">
                            NEW
                          </Badge>
                        )}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-zinc-400 pt-2 pb-6 space-y-6">
                      <div>
                        <h4 className="text-sm font-semibold text-zinc-300 mb-2 uppercase tracking-wide">Description</h4>
                        <p className="leading-relaxed text-[15px]">{finding.description || "No specific sub-description rendered by scanner."}</p>
                      </div>
                      {finding.location && (
                        <div className="bg-black/50 p-5 rounded-xl border border-zinc-700/50 shadow-inner">
                          <h4 className="text-sm font-semibold text-zinc-400 mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-zinc-500"></span>
                            Location Detected
                          </h4>
                          <p className="leading-relaxed text-zinc-300 text-[15px] font-mono whitespace-pre-wrap break-all">{finding.location}</p>
                        </div>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
```

## File: frontend/my-app/app/dashboard/settings/loading.tsx

### frontend.my-app.app.dashboard.settings.loading.SettingsLoading (lines 3-25)
```tsx
function SettingsLoading() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 mt-4 md:mt-0 pb-12">
      <div className="space-y-4 mb-10 border-b border-zinc-800/80 pb-6">
        <Skeleton className="h-8 w-48 bg-zinc-800/80" />
        <Skeleton className="h-4 w-[60%] sm:w-[400px] bg-zinc-800/80" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <Skeleton className="h-[320px] w-full bg-zinc-900/50 border border-zinc-800/80 rounded-xl" />
        </div>
        
        <Skeleton className="h-[240px] w-full bg-zinc-900/50 border border-zinc-800/80 rounded-xl" />
        <Skeleton className="h-[240px] w-full bg-zinc-900/50 border border-zinc-800/80 rounded-xl" />
        
        <div className="md:col-span-2 mt-6">
           <Skeleton className="h-[180px] w-full bg-red-950/20 border border-red-900/20 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
```

## File: frontend/my-app/app/dashboard/settings/page.tsx

### frontend.my-app.app.dashboard.settings.page.SettingsPage (lines 10-129)
```tsx
function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulated mock API save
    setTimeout(() => setIsSaving(false), 900);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-500 pb-12">
      <div className="border-b border-zinc-800/80 pb-6 mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white mb-2">Account Settings</h1>
        <p className="text-zinc-500 text-sm md:text-base">Manage your system profile, notification protocols, and global platform security boundaries.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <form onSubmit={handleSave} className="space-y-6 md:col-span-2">
          {/* Profile Card */}
          <Card className="bg-zinc-900/40 border-zinc-800/60 shadow-md">
            <CardHeader className="bg-zinc-900/20 border-b border-zinc-800/50">
              <CardTitle className="flex items-center gap-2 text-zinc-100 text-lg">
                <User className="w-5 h-5 text-emerald-500" />
                Profile Identity
              </CardTitle>
              <CardDescription className="text-zinc-400">
                Update your identity details. Email resets require secondary verification.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6 tracking-wide">
              <div className="space-y-3">
                <Label htmlFor="name" className="text-zinc-300 font-medium">Full Name</Label>
                <Input id="name" defaultValue="Security Administrator" className="bg-zinc-950/80 border-zinc-800 h-11 focus-visible:ring-emerald-500/50" />
              </div>
              <div className="space-y-3">
                <Label htmlFor="email" className="text-zinc-300 font-medium">Email Address (Read Only)</Label>
                <Input id="email" type="email" defaultValue="admin@secure-saas.com" disabled className="bg-zinc-900 border-zinc-800 opacity-60 h-11" />
              </div>
            </CardContent>
            <CardFooter className="border-t border-zinc-800/80 pt-5 bg-zinc-900/30">
              <Button type="submit" disabled={isSaving} className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm ml-auto px-8 h-10 w-full sm:w-auto font-medium">
                {isSaving ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...</> : "Save Identity Changes"}
              </Button>
            </CardFooter>
          </Card>
        </form>

        {/* Security Card */}
        <Card className="bg-zinc-900/40 border-zinc-800/60 shadow-md h-full flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-zinc-100 text-lg">
              <Lock className="w-5 h-5 text-blue-500" />
              Password Reset
            </CardTitle>
            <CardDescription className="text-zinc-400">
              Securely request a password transition link directly to your administrative email.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-2 mt-auto">
            <Button variant="outline" className="w-full border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white h-11 font-medium bg-zinc-900/50">
              Generate Reset Link
            </Button>
          </CardContent>
        </Card>

        {/* Alerts Settings Card */}
        <Card className="bg-zinc-900/40 border-zinc-800/60 shadow-md h-full flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-zinc-100 text-lg">
              <Bell className="w-5 h-5 text-amber-500" />
              Notification Protocols
            </CardTitle>
            <CardDescription className="text-zinc-400">
              Map outbound routes for Critical and High Severity trigger detections.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-2">
             <div className="flex items-center justify-between p-4 border border-zinc-800 rounded-xl bg-zinc-950/80 shadow-inner">
               <div>
                 <p className="font-semibold text-zinc-200">Email Pipeline</p>
                 <p className="text-xs text-emerald-500/80 font-mono mt-1">✓ Active</p>
               </div>
               <Button size="sm" variant="secondary" className="bg-zinc-800/50 text-zinc-400 pointer-events-none border border-zinc-700/50 h-8 text-xs font-semibold px-4 tracking-wider">LOCKED</Button>
             </div>
             
             <div className="flex items-center justify-between p-4 border border-zinc-800 rounded-xl bg-zinc-950/80 shadow-inner opacity-80">
               <div>
                 <p className="font-semibold text-zinc-200">Slack Webhook</p>
                 <p className="text-xs text-zinc-500 font-mono mt-1">Not configured</p>
               </div>
               <Button size="sm" variant="outline" className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 h-8 text-xs font-semibold px-4 tracking-wider">CONNECT</Button>
             </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-900/30 bg-red-950/10 shadow-sm md:col-span-2 mt-4 relative overflow-hidden">
          {/* Subtle danger background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
          
          <CardHeader className="relative z-10">
            <CardTitle className="flex items-center gap-2 text-red-500 text-lg">
              <ShieldAlert className="w-5 h-5" />
              Target Danger Zone
            </CardTitle>
            <CardDescription className="text-red-400/80 mt-2 max-w-2xl leading-relaxed">
              Once you permanently delete your infrastructure baseline account from the system, there is no going back. All domains, scheduling modules, and historical vulnerability reports are scrubbed entirely.
            </CardDescription>
          </CardHeader>
          <CardContent className="relative z-10 pt-4">
            <Button variant="destructive" className="bg-red-600/90 hover:bg-red-600 font-semibold px-8 h-11 tracking-wide shadow-md shadow-red-900/20">
              Permanently Delete Sub-Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

## File: frontend/my-app/app/dashboard/sites/loading.tsx

### frontend.my-app.app.dashboard.sites.loading.SitesLoading (lines 3-41)
```tsx
function SitesLoading() {
  return (
    <div className="max-w-7xl mx-auto space-y-6 mt-4 md:mt-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48 bg-zinc-800/80" />
          <Skeleton className="h-4 w-64 bg-zinc-800/80" />
        </div>
        <Skeleton className="h-10 w-32 bg-zinc-800/80 rounded-xl max-w-full" />
      </div>

      {/* Main Table Segment */}
      <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 overflow-hidden shadow-sm">
        <div className="bg-zinc-900/80 hidden md:flex p-4 border-b border-zinc-800/80 gap-6">
           <Skeleton className="h-5 flex-[2] bg-zinc-800/80" />
           <Skeleton className="h-5 flex-1 bg-zinc-800/80" />
           <Skeleton className="h-5 flex-1 bg-zinc-800/80" />
           <Skeleton className="h-5 flex-1 bg-zinc-800/80" />
           <Skeleton className="h-5 w-8 bg-zinc-800/80 shrink-0" />
        </div>
        <div className="divide-y divide-zinc-800/50">
          {[...Array(6)].map((_, i) => (
             <div key={i} className="flex flex-col md:flex-row p-4 gap-4 md:gap-6 md:items-center">
               <div className="flex-[2] flex items-center gap-3 w-full">
                 <Skeleton className="h-8 w-8 bg-zinc-800/50 rounded-md shrink-0" />
                 <Skeleton className="h-5 w-[80%] max-w-[200px] bg-zinc-800/50" />
               </div>
               <Skeleton className="h-6 w-16 md:flex-1 bg-zinc-800/50" />
               <Skeleton className="h-4 w-24 md:flex-1 bg-zinc-800/50" />
               <Skeleton className="h-5 w-20 md:flex-1 bg-zinc-800/50 rounded-full" />
               <Skeleton className="h-8 w-8 bg-zinc-800/50 rounded-md hidden md:block shrink-0" />
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

## File: frontend/my-app/app/dashboard/sites/page.tsx

### frontend.my-app.app.dashboard.sites.page.addSiteSchema (lines 42-44)
```tsx
const addSiteSchema = z.object({
  url: z.string().url("Please enter a valid complete URL (e.g. https://example.com)"),
});
```

### frontend.my-app.app.dashboard.sites.page.AddSiteValues (lines 46-46)
```tsx
type AddSiteValues = z.infer<typeof addSiteSchema>;
```

### frontend.my-app.app.dashboard.sites.page.SitesPage (lines 48-363)
```tsx
function SitesPage() {
  const router = useRouter();
  const [sites, setSites] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [scanFreq, setScanFreq] = useState("24");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddSiteValues>({
    resolver: zodResolver(addSiteSchema),
  });

  const fetchSites = async () => {
    setIsLoading(true);
    const token = Cookies.get("token");
    if (!token) return router.push("/login");

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      const res = await fetch(`${API_URL}/sites`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
         setSites(await res.json());
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSites();
  }, [router]);

  const onAddSite = async (data: AddSiteValues) => {
    setIsSubmitting(true);
    const token = Cookies.get("token");
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      
      let siteName = data.url;
      try { siteName = new URL(data.url).hostname; } catch(e) {}

      const res = await fetch(`${API_URL}/sites`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify({ url: data.url, name: siteName, scanFrequency: parseInt(scanFreq) }),
      });

      if (res.ok) {
        const newSite = await res.json();
        // Immediately trigger an initial scan
        await fetch(`${API_URL}/sites/${newSite.id}/scan`, {
          method: "POST",
          headers: { "Authorization": `Bearer ${token}` }
        });
        
        setIsDialogOpen(false);
        reset();
        fetchSites(); // Refresh data table
      }
    } catch (e) {
      console.error("Failed to add site", e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const triggerScan = async (siteId: string) => {
    const token = Cookies.get("token");
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
    // Optimistic UI updates could go here
    try {
      await fetch(`${API_URL}/sites/${siteId}/scan`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` }
      });
      fetchSites();
    } catch (e) {
      console.error("Manual scan failed", e);
    }
  };

  if (isLoading && sites.length === 0) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white mb-1">Monitored Sites</h1>
          <p className="text-zinc-500 text-sm">Manage your targets and trigger manual assessments.</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-xl h-10 px-5 gap-2 shadow-sm">
              <Plus className="w-4 h-4" />
              Add Site
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-zinc-800 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-xl text-zinc-100">Add Monitored Site</DialogTitle>
              <DialogDescription className="text-zinc-400">
                Enter the fully qualified URL of the target infrastructure.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(onAddSite)} className="space-y-4 pt-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-zinc-400 text-sm font-medium">Target URL</Label>
                  <Input
                    {...register("url")}
                    placeholder="https://example.com"
                    className={`bg-zinc-900 border-zinc-800 text-zinc-100 h-11 ${errors.url ? 'border-red-500 focus-visible:ring-red-500/50' : ''}`}
                    autoFocus
                  />
                  {errors.url && (
                    <p className="text-sm text-red-500 font-medium">{errors.url.message}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label className="text-zinc-400 text-sm font-medium">Scan Frequency</Label>
                  <Select value={scanFreq} onValueChange={setScanFreq}>
                    <SelectTrigger className="w-full bg-zinc-900 border-zinc-800 text-zinc-100 h-11">
                      <SelectValue placeholder="Select schedule" />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                      <SelectItem value="1">Every 1 Hour</SelectItem>
                      <SelectItem value="6">Every 6 Hours</SelectItem>
                      <SelectItem value="12">Every 12 Hours</SelectItem>
                      <SelectItem value="24">Daily (24 Hours)</SelectItem>
                      <SelectItem value="168">Weekly (7 Days)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <DialogFooter className="pt-4">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl h-11 shadow-sm"
                >
                  {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Deploy Monitor"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Main Table Segment */}
      <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-zinc-900/80">
            <TableRow className="border-zinc-800/80 hover:bg-transparent">
              <TableHead className="text-zinc-400 font-medium w-[300px]">Target URL</TableHead>
              <TableHead className="text-zinc-400 font-medium">Health Score</TableHead>
              <TableHead className="text-zinc-400 font-medium">Last Scan</TableHead>
              <TableHead className="text-zinc-400 font-medium">Frequency</TableHead>
              <TableHead className="text-right text-zinc-400 font-medium pr-4 w-[80px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sites.length === 0 ? (
              <TableRow className="border-zinc-800/50 hover:bg-zinc-800/30">
                <TableCell colSpan={5} className="text-center py-12 text-zinc-500">
                  <Globe className="w-12 h-12 text-zinc-800 mx-auto mb-4" />
                  <p>No endpoints currently monitored in your workspace.</p>
                </TableCell>
              </TableRow>
            ) : (
              sites.map((site: any) => {
                // Determine latest scan data securely based on explicit array availability
                const latest = site.scans && site.scans.length > 0 ? site.scans[0] : null;
                
                let scanCriticals = 0;
                let scanWarnings = 0;

                if (latest && latest.findings) {
                  latest.findings.forEach((f: any) => {
                    const sev = (f.severity || "").toUpperCase();
                    if (sev === "CRITICAL") scanCriticals++;
                    if (sev === "HIGH" || sev === "MEDIUM") scanWarnings++;
                  });
                }

                // Health Score: colored number — green above 80, amber 50–80, red below 50
                const computedScore = latest 
                  ? (latest.score ?? Math.max(0, 100 - (scanCriticals * 20) - (scanWarnings * 10)))
                  : null;

                let scoreStyle = "text-zinc-500";
                if (computedScore !== null) {
                   if (computedScore >= 80) scoreStyle = "text-emerald-400";
                   else if (computedScore >= 50) scoreStyle = "text-amber-400";
                   else scoreStyle = "text-red-400";
                }

                // Format timestamp
                let lastScanLabel = "Never";
                if (latest && latest.createdAt) {
                  const scanDate = new Date(latest.createdAt);
                  const diffMins = Math.floor((Date.now() - scanDate.getTime()) / 60000);
                  if (diffMins < 60) lastScanLabel = `${diffMins || 1}m ago`;
                  else if (diffMins < 1440) lastScanLabel = `${Math.floor(diffMins/60)}h ago`;
                  else lastScanLabel = `${Math.floor(diffMins/1440)}d ago`;
                }

                return (
                  <TableRow key={site.id} className="border-zinc-800/50 hover:bg-zinc-800/30 transition-colors group">
                    <TableCell className="font-medium text-zinc-200 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-md bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center shrink-0 text-zinc-400">
                          <Globe className="w-4 h-4" />
                        </div>
                        <span className="truncate max-w-[200px] md:max-w-none">{site.url}</span>
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      {latest && latest.status === "PENDING" ? (
                         <div className="flex items-center gap-2 text-blue-400">
                           <Loader2 className="w-4 h-4 animate-spin" />
                           <span className="text-sm font-medium">Scanning</span>
                         </div>
                      ) : computedScore !== null ? (
                        <span className={`text-xl font-bold tracking-tight ${scoreStyle}`}>
                          {computedScore}
                        </span>
                      ) : (
                        <span className="text-zinc-600 font-mono">--</span>
                      )}
                    </TableCell>
                    
                    <TableCell className="text-zinc-400 text-sm">
                      {lastScanLabel}
                    </TableCell>

                    <TableCell className="text-zinc-500">
                       <Badge variant="outline" className="font-normal text-xs text-zinc-400 border-zinc-700/60 bg-zinc-900">
                         Every {site.scanFrequency || 24}h
                       </Badge>
                    </TableCell>

                    <TableCell className="text-right pr-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 text-zinc-400 hover:text-zinc-100 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-[180px] bg-zinc-900 border-zinc-800 text-zinc-200 shadow-xl">
                          <DropdownMenuLabel className="text-xs text-zinc-500 font-normal uppercase tracking-wider">Site actions</DropdownMenuLabel>
                          <DropdownMenuSeparator className="bg-zinc-800" />
                          
                          <DropdownMenuItem 
                            className="flex items-center gap-2 cursor-pointer focus:bg-zinc-800"
                            onClick={() => triggerScan(site.id)}
                            disabled={latest && latest.status === "PENDING"}
                          >
                            <Play className="w-4 h-4 text-emerald-400" />
                            {latest && latest.status === "PENDING" ? "Scan in progress" : "Scan Now"}
                          </DropdownMenuItem>
                          
                          {/* We don't have a specific history page yet, falling back to recent scan if available */}
                          <DropdownMenuItem 
                            className="flex items-center gap-2 cursor-pointer focus:bg-zinc-800"
                            onClick={() => latest && router.push(`/dashboard/scans/${latest.id}`)}
                            disabled={!latest || latest.status === "PENDING"}
                          >
                            <History className="w-4 h-4 text-blue-400" />
                            View Last Scan
                          </DropdownMenuItem>
                          
                          <DropdownMenuSeparator className="bg-zinc-800" />
                          
                          {/* Dummy delete action as user hasn't explicitly supplied backend DELETE router yet */}
                          <DropdownMenuItem className="flex items-center gap-2 text-red-500 focus:text-red-400 cursor-pointer focus:bg-red-500/10">
                            <Trash2 className="w-4 h-4" />
                            Delete Site
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
```

## File: frontend/my-app/app/error.tsx

### frontend.my-app.app.error.GlobalError (lines 3-5)
```tsx
function GlobalError({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) {
  return <RouteError error={error} reset={reset} />;
}
```

## File: frontend/my-app/app/layout.tsx

### frontend.my-app.app.layout.geistSans (lines 5-8)
```tsx
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
```

### frontend.my-app.app.layout.geistMono (lines 10-13)
```tsx
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
```

### frontend.my-app.app.layout.metadata (lines 15-18)
```tsx
const metadata: Metadata = {
  title: "Create Next App",
  description: "Generated by create next app",
};
```

### frontend.my-app.app.layout.RootLayout (lines 20-34)
```tsx
function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
```

## File: frontend/my-app/app/login/loading.tsx

### frontend.my-app.app.login.loading.AuthLoading (lines 3-31)
```tsx
function AuthLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black px-6">
      <div className="w-full max-w-sm space-y-6 bg-zinc-950 p-8 rounded-2xl border border-zinc-800 shadow-xl">
        <div className="flex flex-col space-y-2 text-center items-center">
          <Skeleton className="w-12 h-12 bg-zinc-800 rounded-lg mb-2" />
          <Skeleton className="h-6 w-32 bg-zinc-800" />
          <Skeleton className="h-4 w-48 bg-zinc-800" />
        </div>
        
        <div className="space-y-4 mt-6">
          <div className="space-y-2">
            <Skeleton className="h-4 w-16 bg-zinc-800" />
            <Skeleton className="h-10 w-full bg-zinc-800 rounded-lg" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-20 bg-zinc-800" />
            <Skeleton className="h-10 w-full bg-zinc-800 rounded-lg" />
          </div>
          <Skeleton className="h-10 w-full bg-zinc-800 rounded-lg mt-6" />
        </div>
        
        <div className="flex justify-center mt-6">
           <Skeleton className="h-4 w-40 bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}
```

## File: frontend/my-app/app/login/page.tsx

### frontend.my-app.app.login.page.loginSchema (lines 17-20)
```tsx
const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});
```

### frontend.my-app.app.login.page.LoginFormValues (lines 22-22)
```tsx
type LoginFormValues = z.infer<typeof loginSchema>;
```

### frontend.my-app.app.login.page.LoginPage (lines 24-156)
```tsx
function LoginPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setServerError(null);
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      // Check if we accidentally hit a frontend route that returned HTML
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("text/html")) {
        throw new Error(`API returned HTML instead of JSON. Make sure your Hono backend is running on a separate port (like 3001) and NEXT_PUBLIC_API_URL is correct.`);
      }
      
      const responseData = await response.json().catch(() => ({}));
      
      if (!response.ok) {
        throw new Error(responseData.error || "Login failed");
      }
      
      if (!responseData.token) {
        throw new Error("Received successful response but no token was provided.");
      }
      
      // Save token securely in cookies (expiring in 1 day to match backend)
      Cookies.set("token", responseData.token, { 
        expires: 1, 
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
      });
      
      // Get redirect param if it exists, otherwise go to dashboard
      const params = new URLSearchParams(window.location.search);
      const redirectPath = params.get("redirect") || "/dashboard";
      router.push(redirectPath);
    } catch (error: any) {
      setServerError(error.message || "An unexpected error occurred");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md border-zinc-800 bg-zinc-950/50 shadow-2xl">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight text-zinc-100">Welcome back</CardTitle>
          <CardDescription className="text-zinc-400">
            Enter your email to sign in to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-300">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                {...register("email")}
                className={`bg-zinc-900 border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus-visible:ring-1 focus-visible:ring-primary ${
                  errors.email ? "border-red-500 focus-visible:ring-red-500" : ""
                }`}
                disabled={isSubmitting}
              />
              {errors.email && (
                <p className="text-sm font-medium text-red-500">{errors.email.message}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-zinc-300">Password</Label>
              </div>
              <Input
                id="password"
                type="password"
                {...register("password")}
                className={`bg-zinc-900 border-zinc-800 text-zinc-100 focus-visible:ring-1 focus-visible:ring-primary ${
                  errors.password ? "border-red-500 focus-visible:ring-red-500" : ""
                }`}
                disabled={isSubmitting}
              />
              {errors.password && (
                <p className="text-sm font-medium text-red-500">{errors.password.message}</p>
              )}
            </div>

            {serverError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-md">
                <p className="text-sm font-medium text-red-500 text-center">{serverError}</p>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-wrap items-center justify-center gap-2 border-t border-zinc-800/50 pt-6">
          <div className="text-sm text-zinc-400">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Sign up
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
```

## File: frontend/my-app/app/onboarding/loading.tsx

### frontend.my-app.app.onboarding.loading.OnboardingLoading (lines 3-18)
```tsx
function OnboardingLoading() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col items-center text-center">
        <Skeleton className="w-16 h-16 bg-zinc-800 rounded-2xl mb-6 shadow-inner" />
        <Skeleton className="h-8 w-[80%] bg-zinc-800 mb-3" />
        <Skeleton className="h-4 w-[90%] bg-zinc-800 mb-10" />
        
        <div className="w-full space-y-4">
           <Skeleton className="h-14 w-full bg-zinc-800 rounded-xl" />
           <Skeleton className="h-14 w-full bg-zinc-800 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
```

## File: frontend/my-app/app/onboarding/page.tsx

### frontend.my-app.app.onboarding.page.onboardingSchema (lines 16-18)
```tsx
const onboardingSchema = z.object({
  url: z.string().url("Please enter a valid URL (e.g., https://example.com)"),
});
```

### frontend.my-app.app.onboarding.page.OnboardingValues (lines 20-20)
```tsx
type OnboardingValues = z.infer<typeof onboardingSchema>;
```

### frontend.my-app.app.onboarding.page.OnboardingPage (lines 22-222)
```tsx
function OnboardingPage() {
  const router = useRouter();
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Initializing scan...");
  const [scanFreq, setScanFreq] = useState("24");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OnboardingValues>({
    resolver: zodResolver(onboardingSchema),
  });

  // Fake intelligent progress animation that slows down as it gets closer to 90%
  useEffect(() => {
    if (!isScanning) return;
    
    let currentProgress = 0;
    const interval = setInterval(() => {
      // Moves halfway to 95% on each tick, to simulate realistic non-deterministic loading
      currentProgress += (95 - currentProgress) * 0.15; 
      setProgress(Math.floor(currentProgress));
      
      if (currentProgress > 15 && currentProgress < 40) setStatusText("Analyzing DNS records...");
      if (currentProgress >= 40 && currentProgress < 70) setStatusText("Checking SSL configuration...");
      if (currentProgress >= 70) setStatusText("Scanning for exposed vulnerabilities...");
      
    }, 400);

    return () => clearInterval(interval);
  }, [isScanning]);

  const pollScanStatus = async (scanId: string, API_URL: string, token: string) => {
    // Poll a maximum of 12 times (~18 seconds)
    for (let i = 0; i < 12; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      try {
        const res = await fetch(`${API_URL}/scans/${scanId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const scan = await res.json();
          // If a background worker changes this from PENDING to something else
          if (scan.status !== "PENDING") {
            return true;
          }
        }
      } catch (e) {
        // Network flutter, continue polling
      }
    }
    return false;
  };

  const onSubmit = async (data: OnboardingValues) => {
    setIsScanning(true);
    setProgress(5);
    
    const token = Cookies.get("token");
    if (!token) {
      router.push("/login?redirect=/onboarding");
      return;
    }

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      
      // Attempt to extract domains vs raw urls nicely
      let siteName = data.url;
      try {
        siteName = new URL(data.url).hostname;
      } catch (e) {}

      // 1. Submit site to backend
      const siteRes = await fetch(`${API_URL}/sites`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ url: data.url, name: siteName, scanFrequency: parseInt(scanFreq) }),
      });

      if (!siteRes.ok) throw new Error("Failed to add site");
      const site = await siteRes.json();

      // 2. Trigger initial baseline scan
      const scanRes = await fetch(`${API_URL}/sites/${site.id}/scan`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` }
      });

      if (scanRes.ok) {
        const { scanId } = await scanRes.json();
        // 3. Wait gracefully while polling
        await pollScanStatus(scanId, API_URL, token);
      } else {
        // Fallback simulated wait if scanning endpoint has a hiccup
        await new Promise(r => setTimeout(r, 4000));
      }
      
      // Success threshold reached
      setProgress(100);
      setStatusText("Scan complete! Preparing your dashboard...");
      
      setTimeout(() => {
        router.push("/dashboard");
      }, 750);
      
    } catch (error) {
      // If the backend fails (maybe the worker isn't running yet locally), 
      // we still provide a great UX and push them through to the dashboard.
      setTimeout(() => router.push("/dashboard"), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-hidden">
      {/* Background radial gradient to give it a premium focus feel */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl rounded-full" />
      
      <div className="w-full max-w-xl z-10">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-primary shadow-2xl">
            <Shield className="w-8 h-8" />
          </div>
        </div>
        
        <h1 className="text-3xl md:text-5xl font-extrabold text-white text-center mb-4 tracking-tight">
          What website are we securing?
        </h1>
        <p className="text-zinc-400 text-center mb-10 text-lg max-w-md mx-auto">
          Enter your production domain. We'll run a completely non-intrusive baseline scan to locate immediate vulnerabilities.
        </p>

        {!isScanning ? (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <Globe className="h-6 w-6 text-zinc-500 group-focus-within:text-primary transition-colors" />
              </div>
              <Input
                {...register("url")}
                autoFocus
                placeholder="https://example.com"
                className={`w-full h-16 pl-14 pr-6 bg-zinc-900/80 border-2 text-lg rounded-2xl text-white placeholder:text-zinc-600 focus-visible:ring-0 focus-visible:border-primary transition-all shadow-xl ${
                  errors.url ? "border-red-500" : "border-zinc-800"
                }`}
              />
              <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
                <Button 
                  type="submit" 
                  className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90 transition-all p-0 shadow-lg shadow-primary/25"
                >
                  <ArrowRight className="h-5 w-5 text-primary-foreground" />
                </Button>
              </div>
            </div>
            
            <div className="pt-2">
              <Select value={scanFreq} onValueChange={setScanFreq}>
                <SelectTrigger className="w-full sm:w-[50%] mx-auto bg-zinc-900 border-zinc-800 text-zinc-300 h-11 rounded-xl">
                  <SelectValue placeholder="Monitoring Schedule" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                  <SelectItem value="1">High Priority (1 Hour Intervals)</SelectItem>
                  <SelectItem value="6">Frequent (6 Hour Intervals)</SelectItem>
                  <SelectItem value="24">Standard (Daily Scans)</SelectItem>
                  <SelectItem value="168">Low Priority (Weekly Scans)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {errors.url && (
              <p className="text-sm font-medium text-red-500 text-center mt-3 animate-in fade-in slide-in-from-top-1">
                {errors.url.message}
              </p>
            )}
          </form>
        ) : (
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-500 shadow-2xl">
            <div className="flex justify-between items-end mb-4">
              <span className="text-zinc-200 font-medium">{statusText}</span>
              <span className="text-primary font-mono font-bold text-lg">{progress}%</span>
            </div>
            <Progress 
              value={progress} 
              className="h-2 bg-zinc-800"
              indicatorColor="bg-primary shadow-[0_0_10px_theme(colors.primary.DEFAULT)]" 
            />
            <p className="text-zinc-500 text-sm mt-6 text-center">
              This might take a moment. You can safely wait here while we process the initial results.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
```

## File: frontend/my-app/app/page.tsx

### frontend.my-app.app.page.LandingPage (lines 8-238)
```tsx
async function LandingPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");
  const isAuthenticated = !!token;
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Top Navbar */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-zinc-900/50 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-zinc-100 rounded text-zinc-900 flex items-center justify-center font-bold text-sm">S</div>
          <span className="font-bold text-zinc-100 tracking-tight text-lg">SecureSaaS</span>
        </div>
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <Link href="/dashboard" tabIndex={-1}>
              <Button className="h-9 px-5 rounded-lg bg-zinc-100 text-zinc-900 hover:bg-zinc-200 font-medium tracking-tight shadow-sm">
                Go to Dashboard
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors">
                Log in
              </Link>
              <Link href="/signup" tabIndex={-1}>
                <Button className="h-9 px-4 rounded-lg bg-zinc-100 text-zinc-900 hover:bg-zinc-200 font-medium tracking-tight">
                  Sign up
                </Button>
              </Link>
            </>
          )}
        </div>
      </header>
      {/* Hero Section */}
      <section className="relative px-6 py-24 md:py-32 flex flex-col items-center text-center overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-zinc-100 to-zinc-500 bg-clip-text text-transparent">
            Secure Your Web Assets in Seconds
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl leading-relaxed">
            Automated vulnerability scanning, real-time alerts, and comprehensive security health monitoring for modern SaaS platforms.
          </p>
          
          <div className="flex flex-col sm:flex-row w-full max-w-lg items-center gap-3">
            <Input 
              type="url" 
              placeholder="https://yourwebsite.com" 
              className="h-12 bg-zinc-900/50 border-zinc-800 focus-visible:ring-1 focus-visible:ring-zinc-300 rounded-xl text-base px-4"
            />
            {isAuthenticated ? (
              <Link href="/dashboard" className="w-full sm:w-auto shrink-0" tabIndex={-1}>
                <Button size="lg" className="w-full h-12 rounded-xl font-medium px-8 bg-zinc-100 text-zinc-900 hover:bg-zinc-200 shadow-sm">
                  Go to Dashboard
                </Button>
              </Link>
            ) : (
              <Link href="/signup" className="w-full sm:w-auto shrink-0" tabIndex={-1}>
                <Button size="lg" className="w-full h-12 rounded-xl font-medium px-8 bg-zinc-100 text-zinc-900 hover:bg-zinc-200 shadow-sm">
                  Scan your site free
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="px-6 py-12 border-y border-zinc-800/40 bg-black/40">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <p className="text-xs font-medium text-zinc-500 mb-8 uppercase tracking-[0.2em] font-mono">Trusted by 500+ forward-thinking businesses</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-70">
            <div className="flex items-center gap-3 text-xl font-bold">
              <div className="w-8 h-8 rounded-md bg-gradient-to-br from-zinc-700 to-zinc-900 border border-zinc-700 flex items-center justify-center shadow-inner">
                <span className="text-zinc-300 text-sm">△</span>
              </div>
              <span className="tracking-tight text-zinc-200">AcmeCorp</span>
            </div>
            <div className="flex items-center gap-3 text-xl font-bold">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-800 to-zinc-950 border border-zinc-700 flex items-center justify-center">
                <span className="text-zinc-300 text-sm">❖</span>
              </div>
              <span className="tracking-tight text-zinc-200">Nexus</span>
            </div>
            <div className="flex items-center gap-3 text-xl font-bold">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-zinc-700 to-zinc-900 border border-zinc-700 flex items-center justify-center rotate-45">
                <span className="text-zinc-300 text-sm -rotate-45">✦</span>
              </div>
              <span className="tracking-tight text-zinc-200">Vanguard</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Enterprise-grade security, zero complexity</h2>
            <p className="text-zinc-400 text-lg">Everything you need to monitor and protect your applications.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <Card className="bg-zinc-900/40 border-zinc-800/50 hover:bg-zinc-900/60 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-zinc-800/80 border border-zinc-700/50 rounded-xl flex items-center justify-center mb-5 text-zinc-100 shadow-sm">
                  <ShieldCheck className="w-6 h-6 text-zinc-300" />
                </div>
                <CardTitle className="text-xl">Continuous Scanning</CardTitle>
                <CardDescription className="text-base text-zinc-400 mt-2 leading-relaxed">
                  Automated daily scans to detect new vulnerabilities before they can be exploited by attackers.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-zinc-900/40 border-zinc-800/50 hover:bg-zinc-900/60 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-zinc-800/80 border border-zinc-700/50 rounded-xl flex items-center justify-center mb-5 text-zinc-100 shadow-sm">
                  <Activity className="w-6 h-6 text-zinc-300" />
                </div>
                <CardTitle className="text-xl">Real-time Alerts</CardTitle>
                <CardDescription className="text-base text-zinc-400 mt-2 leading-relaxed">
                  Get notified instantly via Slack, Teams, or email the moment critical issues emerge.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-zinc-900/40 border-zinc-800/50 hover:bg-zinc-900/60 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-zinc-800/80 border border-zinc-700/50 rounded-xl flex items-center justify-center mb-5 text-zinc-100 shadow-sm">
                  <Lock className="w-6 h-6 text-zinc-300" />
                </div>
                <CardTitle className="text-xl">Compliance Ready</CardTitle>
                <CardDescription className="text-base text-zinc-400 mt-2 leading-relaxed">
                  Export detailed, auditor-friendly reports formatted for SOC 2, HIPAA, and ISO 27001 requirements.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="px-6 py-24 md:py-32 bg-zinc-950/50 border-t border-zinc-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Simple, transparent pricing</h2>
            <p className="text-zinc-400 text-lg">Scale your security posture as your platform grows.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
            {/* Starter */}
            <Card className="bg-zinc-900/30 border-zinc-800/50 p-8 flex flex-col h-full rounded-2xl">
              <div className="mb-6">
                <h3 className="text-xl font-medium mb-2 text-zinc-200">Starter</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-zinc-100">$49</span>
                  <span className="text-zinc-500 font-medium">/mo</span>
                </div>
              </div>
              <p className="text-zinc-400 text-sm flex-grow mb-8">Perfect for small initial projects and solo founders.</p>
              <ul className="space-y-4 mb-8 text-sm text-zinc-300 font-medium">
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-zinc-500" /> 1 Project</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-zinc-500" /> Weekly scans</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-zinc-500" /> Basic reporting</li>
              </ul>
              <Button variant="outline" className="w-full mt-auto border-zinc-800 hover:bg-zinc-800 text-zinc-300 h-11 rounded-xl">Get Started</Button>
            </Card>

            {/* Pro */}
            <Card className="bg-zinc-900/80 border-zinc-600 relative p-8 flex flex-col h-full md:-mt-6 md:-mb-6 shadow-2xl shadow-black rounded-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-100 text-zinc-900 text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
                MOST POPULAR
              </div>
              <div className="mb-6">
                <h3 className="text-xl font-medium mb-2 text-zinc-200">Pro</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-zinc-100">$149</span>
                  <span className="text-zinc-500 font-medium">/mo</span>
                </div>
              </div>
              <p className="text-zinc-400 text-sm flex-grow mb-8">For growing businesses that need advanced security monitoring.</p>
              <ul className="space-y-4 mb-8 text-sm text-zinc-200 font-medium">
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-zinc-100" /> Up to 5 Projects</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-zinc-100" /> Daily scans</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-zinc-100" /> Slack & Email Alerts</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-zinc-100" /> Advanced Reporting</li>
              </ul>
              <Button className="w-full mt-auto h-11 rounded-xl font-medium bg-zinc-100 text-zinc-900 hover:bg-zinc-200">Start Free Trial</Button>
            </Card>

            {/* Enterprise */}
            <Card className="bg-zinc-900/30 border-zinc-800/50 p-8 flex flex-col h-full rounded-2xl">
              <div className="mb-6">
                <h3 className="text-xl font-medium mb-2 text-zinc-200">Enterprise</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-zinc-100">Custom</span>
                </div>
              </div>
              <p className="text-zinc-400 text-sm flex-grow mb-8">For large scale organizations with custom compliance needs.</p>
              <ul className="space-y-4 mb-8 text-sm text-zinc-300 font-medium">
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-zinc-500" /> Unlimited Projects</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-zinc-500" /> On-demand scans</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-zinc-500" /> Dedicated support</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-zinc-500" /> Custom integrations</li>
              </ul>
              <Button variant="outline" className="w-full mt-auto border-zinc-800 hover:bg-zinc-800 text-zinc-300 h-11 rounded-xl">Contact Sales</Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-zinc-900 mt-auto bg-black">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-zinc-200 rounded text-zinc-900 flex items-center justify-center font-bold text-xs">S</div>
            <span className="font-semibold text-zinc-200 tracking-tight">SecureSaaS</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors">Terms</a>
            <a href="#" className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors">Privacy</a>
            <a href="#" className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
```

## File: frontend/my-app/app/signup/loading.tsx

### frontend.my-app.app.signup.loading.AuthLoading (lines 3-35)
```tsx
function AuthLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black px-6">
      <div className="w-full max-w-sm space-y-6 bg-zinc-950 p-8 rounded-2xl border border-zinc-800 shadow-xl">
        <div className="flex flex-col space-y-2 text-center items-center">
          <Skeleton className="w-10 h-10 bg-zinc-800 rounded-lg mb-2" />
          <Skeleton className="h-7 w-[60%] bg-zinc-800" />
          <Skeleton className="h-4 w-[80%] bg-zinc-800" />
        </div>
        
        <div className="space-y-4 mt-8">
          <div className="space-y-2">
            <Skeleton className="h-4 w-16 bg-zinc-800" />
            <Skeleton className="h-10 w-full bg-zinc-800 rounded-lg" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-20 bg-zinc-800" />
            <Skeleton className="h-10 w-full bg-zinc-800 rounded-lg" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-24 bg-zinc-800" />
            <Skeleton className="h-10 w-full bg-zinc-800 rounded-lg" />
          </div>
          <Skeleton className="h-10 w-full bg-zinc-800 rounded-lg mt-6" />
        </div>
        
        <div className="flex justify-center mt-6">
           <Skeleton className="h-4 w-48 bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}
```

## File: frontend/my-app/app/signup/page.tsx

### frontend.my-app.app.signup.page.signupSchema (lines 16-20)
```tsx
const signupSchema = z.object({
  name: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
```

### frontend.my-app.app.signup.page.SignupFormValues (lines 22-22)
```tsx
type SignupFormValues = z.infer<typeof signupSchema>;
```

### frontend.my-app.app.signup.page.SignupPage (lines 24-152)
```tsx
function SignupPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormValues) => {
    setServerError(null);
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      // Check if we accidentally hit a frontend URL that returned HTML
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("text/html")) {
        throw new Error(`API returned HTML instead of JSON. Make sure your Hono backend is running on a separate port (like 3001) and NEXT_PUBLIC_API_URL is correct.`);
      }
      
      const responseData = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(responseData.error || "Registration failed");
      }
      
      // Successful registration, redirect to login with intent to onboard
      router.push("/login?redirect=/onboarding");
    } catch (error: any) {
      setServerError(error.message || "An unexpected error occurred");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md border-zinc-800 bg-zinc-950/50 shadow-2xl">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight text-zinc-100">Create an account</CardTitle>
          <CardDescription className="text-zinc-400">
            Enter your information to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-zinc-300">Name (Optional)</Label>
              <Input
                id="name"
                placeholder="John Doe"
                {...register("name")}
                className="bg-zinc-900 border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus-visible:ring-1 focus-visible:ring-primary"
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-300">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                {...register("email")}
                className={`bg-zinc-900 border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus-visible:ring-1 focus-visible:ring-primary ${
                  errors.email ? "border-red-500 focus-visible:ring-red-500" : ""
                }`}
                disabled={isSubmitting}
              />
              {errors.email && (
                <p className="text-sm font-medium text-red-500">{errors.email.message}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-zinc-300">Password</Label>
              <Input
                id="password"
                type="password"
                {...register("password")}
                className={`bg-zinc-900 border-zinc-800 text-zinc-100 focus-visible:ring-1 focus-visible:ring-primary ${
                  errors.password ? "border-red-500 focus-visible:ring-red-500" : ""
                }`}
                disabled={isSubmitting}
              />
              {errors.password && (
                <p className="text-sm font-medium text-red-500">{errors.password.message}</p>
              )}
            </div>

            {serverError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-md">
                <p className="text-sm font-medium text-red-500 text-center">{serverError}</p>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                "Sign Up"
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-wrap items-center justify-center gap-2 border-t border-zinc-800/50 pt-6">
          <div className="text-sm text-zinc-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Sign in
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
```

## File: frontend/my-app/app/template.tsx

### frontend.my-app.app.template.Template (lines 4-18)
```tsx
function Template({ children }: { children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0, filter: "blur(4px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, filter: "blur(4px)" }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        className="w-full flex-1 flex flex-col h-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
```

## File: frontend/my-app/components/ui/accordion.tsx

### frontend.my-app.components.ui.accordion.Accordion (lines 9-20)
```tsx
function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.accordion.AccordionItem (lines 22-33)
```tsx
function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("not-last:border-b", className)}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.accordion.AccordionTrigger (lines 35-56)
```tsx
function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring disabled:pointer-events-none disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon data-slot="accordion-trigger-icon" className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden" />
        <ChevronUpIcon data-slot="accordion-trigger-icon" className="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}
```

### frontend.my-app.components.ui.accordion.AccordionContent (lines 58-79)
```tsx
function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-sm data-open:animate-accordion-down data-closed:animate-accordion-up"
      {...props}
    >
      <div
        className={cn(
          "h-(--radix-accordion-content-height) pt-0 pb-2.5 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}
```

## File: frontend/my-app/components/ui/avatar.tsx

### frontend.my-app.components.ui.avatar.Avatar (lines 8-26)
```tsx
function Avatar({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: "default" | "sm" | "lg"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.avatar.AvatarImage (lines 28-42)
```tsx
function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "aspect-square size-full rounded-full object-cover",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.avatar.AvatarFallback (lines 44-58)
```tsx
function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.avatar.AvatarBadge (lines 60-74)
```tsx
function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground bg-blend-color ring-2 ring-background select-none",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.avatar.AvatarGroup (lines 76-87)
```tsx
function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.avatar.AvatarGroupCount (lines 89-103)
```tsx
function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className
      )}
      {...props}
    />
  )
}
```

## File: frontend/my-app/components/ui/badge.tsx

### frontend.my-app.components.ui.badge.badgeVariants (lines 7-28)
```tsx
const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
        outline:
          "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost:
          "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)
```

### frontend.my-app.components.ui.badge.Badge (lines 30-47)
```tsx
function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}
```

## File: frontend/my-app/components/ui/button.tsx

### frontend.my-app.components.ui.button.buttonVariants (lines 7-42)
```tsx
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
```

### frontend.my-app.components.ui.button.Button (lines 44-65)
```tsx
function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}
```

## File: frontend/my-app/components/ui/card.tsx

### frontend.my-app.components.ui.card.Card (lines 5-21)
```tsx
function Card({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex flex-col gap-4 overflow-hidden rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.card.CardHeader (lines 23-34)
```tsx
function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-4 group-data-[size=sm]/card:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.card.CardTitle (lines 36-47)
```tsx
function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.card.CardDescription (lines 49-57)
```tsx
function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.card.CardAction (lines 59-70)
```tsx
function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.card.CardContent (lines 72-80)
```tsx
function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-4 group-data-[size=sm]/card:px-3", className)}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.card.CardFooter (lines 82-93)
```tsx
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/card:p-3",
        className
      )}
      {...props}
    />
  )
}
```

## File: frontend/my-app/components/ui/dialog.tsx

### frontend.my-app.components.ui.dialog.Dialog (lines 10-14)
```tsx
function Dialog({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}
```

### frontend.my-app.components.ui.dialog.DialogTrigger (lines 16-20)
```tsx
function DialogTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}
```

### frontend.my-app.components.ui.dialog.DialogPortal (lines 22-26)
```tsx
function DialogPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}
```

### frontend.my-app.components.ui.dialog.DialogClose (lines 28-32)
```tsx
function DialogClose({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}
```

### frontend.my-app.components.ui.dialog.DialogOverlay (lines 34-48)
```tsx
function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.dialog.DialogContent (lines 50-86)
```tsx
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close data-slot="dialog-close" asChild>
            <Button
              variant="ghost"
              className="absolute top-2 right-2"
              size="icon-sm"
            >
              <XIcon
              />
              <span className="sr-only">Close</span>
            </Button>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}
```

### frontend.my-app.components.ui.dialog.DialogHeader (lines 88-96)
```tsx
function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.dialog.DialogFooter (lines 98-123)
```tsx
function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close asChild>
          <Button variant="outline">Close</Button>
        </DialogPrimitive.Close>
      )}
    </div>
  )
}
```

### frontend.my-app.components.ui.dialog.DialogTitle (lines 125-139)
```tsx
function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "font-heading text-base leading-none font-medium",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.dialog.DialogDescription (lines 141-155)
```tsx
function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}
```

## File: frontend/my-app/components/ui/dropdown-menu.tsx

### frontend.my-app.components.ui.dropdown-menu.DropdownMenu (lines 9-13)
```tsx
function DropdownMenu({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuPortal (lines 15-21)
```tsx
function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  )
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuTrigger (lines 23-32)
```tsx
function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuContent (lines 34-51)
```tsx
function DropdownMenuContent({
  className,
  align = "start",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        align={align}
        className={cn("z-50 max-h-(--radix-dropdown-menu-content-available-height) w-(--radix-dropdown-menu-trigger-width) min-w-32 origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:overflow-hidden data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuGroup (lines 53-59)
```tsx
function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  )
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuItem (lines 61-82)
```tsx
function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuCheckboxItem (lines 84-116)
```tsx
function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      checked={checked}
      {...props}
    >
      <span
        className="pointer-events-none absolute right-2 flex items-center justify-center"
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon
          />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuRadioGroup (lines 118-127)
```tsx
function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuRadioItem (lines 129-159)
```tsx
function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <span
        className="pointer-events-none absolute right-2 flex items-center justify-center"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon
          />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuLabel (lines 161-179)
```tsx
function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuSeparator (lines 181-192)
```tsx
function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuShortcut (lines 194-208)
```tsx
function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-focus/dropdown-menu-item:text-accent-foreground",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuSub (lines 210-214)
```tsx
function DropdownMenuSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuSubTrigger (lines 216-238)
```tsx
function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}
```

### frontend.my-app.components.ui.dropdown-menu.DropdownMenuSubContent (lines 240-251)
```tsx
function DropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={cn("z-50 min-w-[96px] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-lg bg-popover p-1 text-popover-foreground shadow-lg ring-1 ring-foreground/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className )}
      {...props}
    />
  )
}
```

## File: frontend/my-app/components/ui/error-boundary.tsx

### frontend.my-app.components.ui.error-boundary.RouteError (lines 6-31)
```tsx
function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] p-6 text-center animate-in fade-in zoom-in-95">
      <div className="w-16 h-16 bg-red-500/10 text-red-500 flex items-center justify-center rounded-2xl mb-6 shadow-sm border border-red-500/20">
        <AlertOctagon className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-zinc-100 mb-2">Something went wrong</h2>
      <p className="text-zinc-400 mb-6 max-w-sm">
        {error.message || "An unexpected error occurred while loading this view."}
      </p>
      <Button 
        onClick={() => reset()} 
        className="bg-zinc-100 text-zinc-900 hover:bg-zinc-200 shadow-sm rounded-xl font-medium gap-2 h-11 px-6"
      >
        <RotateCcw className="w-4 h-4" />
        Try again
      </Button>
    </div>
  );
}
```

## File: frontend/my-app/components/ui/input.tsx

### frontend.my-app.components.ui.input.Input (lines 5-17)
```tsx
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}
```

## File: frontend/my-app/components/ui/label.tsx

### frontend.my-app.components.ui.label.Label (lines 8-22)
```tsx
function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}
```

## File: frontend/my-app/components/ui/progress.tsx

### frontend.my-app.components.ui.progress.Progress (lines 8-27)
```tsx
const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> & { indicatorColor?: string }
>(({ className, value, indicatorColor, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    data-slot="progress"
    className={cn(
      "relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted",
      className
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn("size-full flex-1 bg-primary transition-all", indicatorColor)}
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
))
```

## File: frontend/my-app/components/ui/select.tsx

### frontend.my-app.components.ui.select.Select (lines 9-13)
```tsx
function Select({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}
```

### frontend.my-app.components.ui.select.SelectGroup (lines 15-26)
```tsx
function SelectGroup({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.select.SelectValue (lines 28-32)
```tsx
function SelectValue({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}
```

### frontend.my-app.components.ui.select.SelectTrigger (lines 34-58)
```tsx
function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}
```

### frontend.my-app.components.ui.select.SelectContent (lines 60-91)
```tsx
function SelectContent({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-align-trigger={position === "item-aligned"}
        className={cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-36 origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", position ==="popper"&&"data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className )}
        position={position}
        align={align}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          data-position={position}
          className={cn(
            "data-[position=popper]:h-(--radix-select-trigger-height) data-[position=popper]:w-full data-[position=popper]:min-w-(--radix-select-trigger-width)",
            position === "popper" && ""
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}
```

### frontend.my-app.components.ui.select.SelectLabel (lines 93-104)
```tsx
function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("px-1.5 py-1 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.select.SelectItem (lines 106-128)
```tsx
function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      )}
      {...props}
    >
      <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className="pointer-events-none" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}
```

### frontend.my-app.components.ui.select.SelectSeparator (lines 130-141)
```tsx
function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.select.SelectScrollUpButton (lines 143-160)
```tsx
function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronUpIcon
      />
    </SelectPrimitive.ScrollUpButton>
  )
}
```

### frontend.my-app.components.ui.select.SelectScrollDownButton (lines 162-179)
```tsx
function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronDownIcon
      />
    </SelectPrimitive.ScrollDownButton>
  )
}
```

## File: frontend/my-app/components/ui/skeleton.tsx

### frontend.my-app.components.ui.skeleton.Skeleton (lines 3-11)
```tsx
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}
```

## File: frontend/my-app/components/ui/table.tsx

### frontend.my-app.components.ui.table.Table (lines 7-20)
```tsx
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  )
}
```

### frontend.my-app.components.ui.table.TableHeader (lines 22-30)
```tsx
function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.table.TableBody (lines 32-40)
```tsx
function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.table.TableFooter (lines 42-53)
```tsx
function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.table.TableRow (lines 55-66)
```tsx
function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.table.TableHead (lines 68-79)
```tsx
function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.table.TableCell (lines 81-92)
```tsx
function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}
```

### frontend.my-app.components.ui.table.TableCaption (lines 94-105)
```tsx
function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}
```

## File: frontend/my-app/lib/utils.ts

### frontend.my-app.lib.utils.cn (lines 4-6)
```typescript
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

## File: frontend/my-app/next.config.ts

### frontend.my-app.next.config.nextConfig (lines 3-5)
```typescript
const nextConfig: NextConfig = {
  /* config options here */
};
```

## File: frontend/my-app/proxy.ts

### frontend.my-app.proxy.proxy (lines 4-18)
```typescript
function proxy(request: NextRequest) {
  const token = request.cookies.get('token');
  const isAuthRoute = request.nextUrl.pathname.startsWith('/login') || request.nextUrl.pathname.startsWith('/signup');
  const isProtectedRoute = request.nextUrl.pathname.startsWith('/dashboard') || request.nextUrl.pathname.startsWith('/onboarding');

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login?redirect=/onboarding', request.url));
  }

  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}
```

### frontend.my-app.proxy.config (lines 20-22)
```typescript
const config = {
  matcher: ['/dashboard/:path*', '/onboarding', '/login', '/signup'],
};
```

## File: scratch/listModels.ts

### scratch.listModels.genAI (lines 4-4)
```typescript
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
```

### scratch.listModels.listModels (lines 6-14)
```typescript
async function listModels() {
  const models = await genAI.getGenerativeModel({ model: "gemini-pro" }); // Dummy model to get list
  // Wait, the SDK doesn't have a direct listModels method on the client instance the same way Python does.
  // We use the REST API or the generativeAI object's fetch method.
  
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
  const data = await response.json();
  console.log(JSON.stringify(data, null, 2));
}
```

## File: scratch/testChunker.ts

### scratch.testChunker.__dirname (lines 5-5)
```typescript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### scratch.testChunker.exampleFile (lines 6-11)
```typescript
const exampleFile = {
  absolutePath: path.resolve(__dirname, "../scratch/testClass.ts"),
  relativePath: "scratch/testClass.ts",
  language: "typescript",
  hash: "dummy",
};
```

### scratch.testChunker.test (lines 13-24)
```typescript
async function test() {
  console.log(`Chunking ${exampleFile.relativePath}...`);
  const { chunks, refs } = await chunkFile(exampleFile);
  console.log(`Found ${chunks.length} chunks and ${refs.length} refs.`);
  
  chunks.forEach(c => {
    console.log(`\n--- Chunk: ${c.fqn} [${c.chunkLevel}] ---`);
    console.log(`Type: ${c.chunkType}`);
    console.log(`Lines: ${c.startLine}-${c.endLine}`);
    console.log(`Summary/Text: ${c.rawText.substring(0, 200)}...`);
  });
}
```

## File: scratch/testClass.ts

### scratch.testClass.TestClass (lines 4-16)
```typescript
Class: TestClass
Inheritance: 
Docstring: /**
 * This is a test class
 */
Methods:

```

### scratch.testClass.TestClass.constructor (lines 5-7)
```typescript
constructor(public name: string) {
    super();
  }
```

### scratch.testClass.TestClass.testMethod (lines 12-15)
```typescript
public testMethod(arg: string): number {
    console.log(this.name, arg);
    return 42;
  }
```

### scratch.testClass.standalone (lines 18-20)
```typescript
function standalone() {
  return "hello";
}
```

## File: scratch/testGrammars.ts

### scratch.testGrammars.parser (lines 9-9)
```typescript
const parser = new Parser();
```

## File: scratch/testHNSW.ts

### scratch.testHNSW.index (lines 4-4)
```typescript
const index = new hnswlib.HierarchicalNSW("ip", 768);
```

### scratch.testHNSW.v1 (lines 8-8)
```typescript
const v1 = new Array(768).fill(0).map(() => Math.random());
```

## File: scratch/testProject.ts

### scratch.testProject.__dirname (lines 11-11)
```typescript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### scratch.testProject.rootDir (lines 14-16)
```typescript
const rootDir = process.argv[2] 
  ? path.resolve(process.argv[2]) 
  : path.resolve(__dirname, "..");
```

### scratch.testProject.testProject (lines 18-74)
```typescript
async function testProject() {
  console.log(chalk.bold.blue(`\n=== Testing AI Context Generator Pipeline on ${path.basename(rootDir)} ===`));
  console.log(chalk.dim(`Project Root: ${rootDir}\n`));

  // 1. Walk the project
  console.log(chalk.cyan(`Step 1: Walking project...`));
  const files = await walkProject(rootDir);
  console.log(chalk.green(`✓ Found ${files.length} source files.\n`));

  const symbolTable = new SymbolTable();
  const graphStore = new GraphStore();
  graphStore.clear();

  const allChunks = [];
  const allRefs = [];

  // 2. Chunk each file
  console.log(chalk.cyan(`Step 2: Parsing and Chunking...`));
  
  for (const file of files) {
    process.stdout.write(chalk.dim(`  Processing ${file.relativePath}... `));
    try {
      const { chunks, refs } = await chunkFile(file);
      allChunks.push(...chunks);
      allRefs.push(...refs);
      
      for (const chunk of chunks) {
        symbolTable.addChunk(chunk);
      }
      
      console.log(chalk.green(`${chunks.length} chunks`));
    } catch (error) {
      console.log(chalk.red(`FAILED`));
      console.error(error);
    }
  }

  // 3. Resolve Edges
  console.log(chalk.cyan(`\nStep 3: Resolving Edges...`));
  const resolver = new EdgeResolver(symbolTable);
  const edges = resolver.resolveEdges(allRefs, allChunks);
  console.log(chalk.green(`✓ Resolved ${edges.length} edges from ${allRefs.length} raw references.`));

  // 4. Persistence
  console.log(chalk.cyan(`\nStep 4: Persisting to SQLite...`));
  graphStore.insertChunks(allChunks);
  graphStore.insertEdges(edges);
  graphStore.insertUnresolvedRefs(allRefs.filter(r => !edges.find(e => e.fromChunkId === r.fromChunkId && e.toChunkId === r.rawReference))); // Simplified
  console.log(chalk.green(`✓ Data saved to .context-engine/graph.db`));

  console.log(chalk.bold.blue(`\n=== Summary ===`));
  console.log(`Total Files indexed: ${files.length}`);
  console.log(`Total Semantic Chunks: ${allChunks.length}`);
  console.log(`Total Resolved Edges: ${edges.length}`);
  console.log(`Total Unresolved Refs: ${allRefs.length - edges.length}`);
  console.log(chalk.bold.green(`\nPipeline test successful! ready for Phase 5 (Embeddings).\n`));
}
```

## File: scratch/testWalker.ts

### scratch.testWalker.__dirname (lines 5-5)
```typescript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### scratch.testWalker.rootDir (lines 6-6)
```typescript
const rootDir = path.resolve(__dirname, "..");
```

### scratch.testWalker.test (lines 8-15)
```typescript
async function test() {
  console.log(`Walking project in ${rootDir}...`);
  const files = await walkProject(rootDir);
  console.log(`Found ${files.length} new/changed source files:`);
  files.forEach(f => {
    console.log(` - [${f.language}] ${f.relativePath} (${f.hash})`);
  });
}
```

## File: scripts/eval.ts

### scripts.eval.GoldenQuery (lines 6-9)
```typescript
interface GoldenQuery {
  query: string;
  expectedChunkIds: string[];
}
```

### scripts.eval.GOLDEN_SET (lines 11-21)
```typescript
const GOLDEN_SET: GoldenQuery[] = [
  {
    query: "How do I calculate file hashes?",
    expectedChunkIds: ["src.utils.hasher.computeHash"], // Simplified: using FQNs as a proxy for IDs for readability
  },
  {
    query: "How does the file walker handle ignoring files?",
    expectedChunkIds: ["src.walker.fileWalker.walkProject", "src.walker.fileWalker.DEFAULT_IGNORE"],
  },
  // ... Imagine 25-30 more here
];
```

### scripts.eval.runEval (lines 23-70)
```typescript
async function runEval() {
  const rootDir = process.cwd();
  const config = await loadConfig(rootDir);
  const db = new Database(".context-engine/graph.db");

  console.log(chalk.bold.blue("\n=== Starting Retrieval Evaluation ===\n"));

  let totalRecall = 0;

  for (const item of GOLDEN_SET) {
    console.log(`Query: "${item.query}"`);
    
    // We need to resolve FQNs to IDs for the eval
    const expectedIds = item.expectedChunkIds.map(fqn => {
      const row = db.prepare("SELECT id FROM chunks WHERE fqn = ?").get(fqn) as any;
      return row ? row.id : fqn;
    });

    const context = await retrieveContext(item.query, {
      tokenBudget: 16000,
      topK: 20,
      weights: config.scoringWeights!,
    }, db);

    // Check if expected IDs/FQNs appear in the context
    // This is a bit coarse (string matching) but works for a quick eval
    let foundCount = 0;
    for (const fqn of item.expectedChunkIds) {
      if (context.includes(fqn)) {
        foundCount++;
      }
    }

    const recall = foundCount / item.expectedChunkIds.length;
    totalRecall += recall;

    console.log(`  Recall: ${(recall * 100).toFixed(1)}% (${foundCount}/${item.expectedChunkIds.length})`);
  }

  const meanRecall = (totalRecall / GOLDEN_SET.length) * 100;
  console.log(chalk.bold.green(`\nMean Recall: ${meanRecall.toFixed(1)}%`));
  
  if (meanRecall >= 85) {
    console.log(chalk.bold.green("Result: PASS (Target > 85%)"));
  } else {
    console.log(chalk.bold.yellow("Result: FAIL (Target > 85%) - Tuning needed."));
  }
}
```

## File: src/check_scan.ts

### src.check_scan.scanId (lines 3-3)
```typescript
const scanId = process.argv[2];
```

### src.check_scan.main (lines 10-16)
```typescript
async function main() {
  const scan = await prisma.scan.findUnique({
    where: { id: scanId },
    include: { findings: true },
  });
  console.log(JSON.stringify(scan, null, 2));
}
```

## File: src/checkers/dns.checker.ts

### src.checkers.dns.checker.DNSChecker (lines 6-102)
```typescript
Class: DNSChecker
Inheritance: 
Docstring: N/A
Methods:

```

### src.checkers.dns.checker.DNSChecker.run (lines 7-101)
```typescript
async run(url: string): Promise<CheckResult> {
    const findings: CheckResult['findings'] = [];
    const hostname = new URL(url).hostname;
    const trusted = isTrustedDomain(hostname);

    // 1. Email Security (SPF & DMARC)
    try {
      const txtRecords = await dns.resolveTxt(hostname).catch((e) => {
        if (e.code === 'ENODATA' || e.code === 'ENOTFOUND') return [];
        throw e;
      });

      const spf = txtRecords.flat().find((r) => r.toLowerCase().startsWith('v=spf1'));
      if (!spf && !trusted) {
        findings.push({
          type: 'MISSING_SPF',
          severity: Severity.LOW,
          confidence: 1.0,
          description: `SPF record is missing. Domain ${hostname} is vulnerable to email spoofing.`,
          location: hostname,
        });
      } else if (spf?.includes('all')) {
        // Intelligence: Evaluate SPF strength
        const isStrict = spf.endsWith('-all') || spf.endsWith('~all');
        if (!isStrict) {
          findings.push({
            type: 'WEAK_SPF',
            severity: Severity.LOW,
            confidence: 0.9,
            description: `SPF record for ${hostname} uses broad policy (e.g. +all or ?all).`,
            location: hostname,
          });
        }
      }

      // Check DMARC
      const dmarcDomain = `_dmarc.${hostname}`;
      const dmarcRecords = await dns.resolveTxt(dmarcDomain).catch((e) => {
        if (e.code === 'ENODATA' || e.code === 'ENOTFOUND') return [];
        throw e;
      });
      const dmarc = dmarcRecords.flat().find((r) => r.toLowerCase().startsWith('v=dmarc1'));
      if (!dmarc && !trusted) {
        findings.push({
          type: 'MISSING_DMARC',
          severity: Severity.LOW,
          confidence: 1.0,
          description: `DMARC record is missing on ${hostname}. Missing email authentication reporting.`,
          location: hostname,
        });
      }
    } catch (err: any) {
      console.error(`[DNSChecker] Email Record Error for ${hostname}: ${err.message}`);
    }

    // 2. Certificate Security (CAA)
    try {
      const caaRecords = await dns.resolve(hostname, 'CAA').catch((e) => {
        if (e.code === 'ENODATA' || e.code === 'ENOTFOUND') return [];
        throw e;
      });
      if (caaRecords.length === 0 && !trusted) {
        findings.push({
          type: 'MISSING_CAA',
          severity: Severity.INFO,
          confidence: 0.8,
          description: `No CAA records found for ${hostname}. Any CA can issue certificates for this domain.`,
          location: hostname,
        });
      }
    } catch (err: any) {
      // CAA might not be supported by some resolvers or TLDs
    }

    // 3. Infrastructure Intelligence (MX)
    try {
      const mx = await dns.resolveMx(hostname).catch((e) => {
        if (e.code === 'ENODATA' || e.code === 'ENOTFOUND') return [];
        throw e;
      });
      if (mx.length === 0 && !trusted) {
        findings.push({
          type: 'MISSING_MX',
          severity: Severity.INFO,
          confidence: 1.0,
          description: `No MX records found for ${hostname}. The domain cannot receive email directly.`,
          location: hostname,
        });
      }
    } catch (err: any) {
      // Ignored
    }

    return { checkerName: 'DNSChecker', findings };
  }
```

## File: src/checkers/exposed-files.checker.ts

### src.checkers.exposed-files.checker.ExposedFilesChecker (lines 5-99)
```typescript
Class: ExposedFilesChecker
Inheritance: 
Docstring: N/A
Methods:

```

### src.checkers.exposed-files.checker.ExposedFilesChecker.SENSITIVE_PATHS (lines 6-18)
```typescript
private SENSITIVE_PATHS = [
    '/.env',
    '/.git/config',
    '/.svn/entries',
    '/backup.zip',
    '/backup.sql',
    '/config.php.bak',
    '/wp-config.php.bak',
    '/.htaccess',
    '/.htpasswd',
    '/.ssh/id_rsa',
    '/server-status',
  ]
```

### src.checkers.exposed-files.checker.ExposedFilesChecker.run (lines 20-98)
```typescript
async run(url: string): Promise<CheckResult> {
    const findings: CheckResult['findings'] = [];
    const baseUrl = new URL(url).origin;
    const hostname = new URL(url).hostname;
    const trusted = isTrustedDomain(hostname);

    if (trusted) return { checkerName: 'ExposedFilesChecker', findings };

    // Intelligence: Detect "Soft 404" behavior
    // We fetch a path that definitely doesn't exist and see how the server responds.
    let soft404Detected = false;
    let soft404Data: { status: number; length: number; type: string | null } | null = null;
    try {
      const resp = await fetch(`${baseUrl}/this-path-definitely-does-not-exist-123456`, {
        method: 'GET',
        redirect: 'follow',
      });
      soft404Data = {
        status: resp.status,
        length: parseInt(resp.headers.get('content-length') || '0', 10),
        type: resp.headers.get('content-type'),
      };
      if (resp.status === 200) soft404Detected = true;
    } catch (e) {
      // If we can't even get a 404 baseline, we skip
      return { checkerName: 'ExposedFilesChecker', findings };
    }

    for (const path of this.SENSITIVE_PATHS) {
      try {
        const fullUrl = `${baseUrl}${path}`;
        const resp = await fetch(fullUrl, { method: 'GET', redirect: 'follow' });
        const contentType = resp.headers.get('content-type') || '';
        const contentLength = parseInt(resp.headers.get('content-length') || '0', 10);

        // 1. Basic Status Check
        if (resp.status !== 200) continue;

        // 2. Intelligence: Reject if it looks like the soft 404 response
        if (soft404Detected && contentType === soft404Data?.type) {
          // If length is identical or very similar to soft 404, it's a false positive
          if (Math.abs(contentLength - (soft404Data?.length || 0)) < 100) continue;
        }

        // 3. Intelligence: Reject HTML responses for non-HTML files
        // .env, .git, .zip, .sql should NOT be text/html
        const isHtml = contentType.toLowerCase().includes('text/html');
        const shouldBeHtml = path.endsWith('.html') || path.endsWith('/');
        if (isHtml && !shouldBeHtml) continue;

        // 4. Intelligence: Look for signatures in content (first 1kb)
        const text = await resp.text();
        let confidence = 0.5; // Base confidence for 200 OK

        if (path === '/.env' && (text.includes('=') || text.includes('APP_'))) {
          confidence = 0.95;
        } else if (path === '/.git/config' && text.includes('[core]')) {
          confidence = 0.99;
        } else if (path.endsWith('.zip') || path.endsWith('.sql')) {
          // Headers might be enough if not HTML
          confidence = 0.8;
        }

        if (confidence > 0.7) {
          findings.push({
            type: 'EXPOSED_FILE',
            severity: Severity.HIGH,
            confidence,
            description: `Confirmed exposure of sensitive file: ${path}`,
            location: resp.url,
          });
        }
      } catch (err: any) {
        console.error(`[ExposedFilesChecker] Error checking ${path}: ${err.message}`);
      }
    }

    return { checkerName: 'ExposedFilesChecker', findings };
  }
```

## File: src/checkers/headers.checker.ts

### src.checkers.headers.checker.HeadersChecker (lines 6-148)
```typescript
Class: HeadersChecker
Inheritance: 
Docstring: N/A
Methods:

```

### src.checkers.headers.checker.HeadersChecker.run (lines 7-147)
```typescript
async run(url: string): Promise<CheckResult> {
    const findings: CheckResult['findings'] = [];
    let finalUrl = url;

    try {
      const resp = await fetch(url, { method: 'GET', redirect: 'follow' });
      finalUrl = resp.url;
      const hostname = new URL(finalUrl).hostname;
      const headers = resp.headers;

      if (process.env.DEBUG) {
        console.log(`[HeadersChecker] Raw Headers for ${finalUrl}:`);
        headers.forEach((v, k) => console.log(`  ${k}: ${v}`));
      }

      const getHeader = (name: string) => headers.get(name.toLowerCase());
      const trusted = isTrustedDomain(hostname);

      // HSTS: Strict-Transport-Security
      const hsts = getHeader('Strict-Transport-Security');
      if (!hsts) {
        const preloaded = isHSTSPreloaded(hostname);
        findings.push({
          type: 'MISSING_HSTS',
          severity: preloaded ? Severity.INFO : Severity.MEDIUM,
          confidence: preloaded ? 0.9 : 1.0,
          description: preloaded
            ? `HSTS is missing from headers but ${hostname} is likely preloaded in browsers.`
            : `HTTP Strict Transport Security (HSTS) header is missing on ${finalUrl}.`,
          location: hostname,
        });
      }

      const csp = getHeader('Content-Security-Policy');
      const cspRO = getHeader('Content-Security-Policy-Report-Only');

      if (!csp) {
        if (cspRO) {
          findings.push({
            type: 'CSP_REPORT_ONLY',
            severity: Severity.MEDIUM,
            confidence: 1.0,
            description: `Content Security Policy (CSP) is in report-only mode on ${finalUrl}. It should be enforced.`,
            location: hostname,
          });
        } else if (!trusted) {
          findings.push({
            type: 'MISSING_CSP',
            severity: Severity.MEDIUM,
            confidence: 1.0,
            description: `Content Security Policy (CSP) header is missing on ${finalUrl}.`,
            location: hostname,
          });
        }
      } else {
        // Intelligence: Deeper CSP Analysis
        const directives = csp.toLowerCase().split(';');
        const weakDirectives: string[] = [];

        for (const directive of directives) {
          const trimmed = directive.trim();
          if (trimmed.includes("'unsafe-inline'") || trimmed.includes("'unsafe-eval'")) {
            weakDirectives.push(trimmed);
          }
          // Only check wildcard for script-src, style-src, default-src etc (sensitive ones)
          if (trimmed.startsWith('script-src') || trimmed.startsWith('default-src') || trimmed.startsWith('style-src')) {
            if (trimmed.includes('*') || trimmed.includes('data:')) {
              weakDirectives.push(trimmed);
            }
          }
        }

        if (weakDirectives.length > 0) {
          findings.push({
            type: 'WEAK_CSP',
            severity: Severity.LOW,
            confidence: weakDirectives.length > 1 ? 0.95 : 0.8,
            description: `CSP exists but contains dangerous directives: ${weakDirectives.join('; ')}`,
            location: hostname,
          });
        }
      }

      // X-Frame-Options (Clickjacking)
      const xfo = getHeader('X-Frame-Options');
      if (!xfo && !csp?.toLowerCase().includes('frame-ancestors') && !trusted) {
        findings.push({
          type: 'MISSING_X_FRAME_OPTIONS',
          severity: Severity.LOW,
          confidence: 0.9,
          description: `X-Frame-Options header is missing on ${finalUrl}, risk of clickjacking.`,
          location: hostname,
        });
      }

      // X-Content-Type-Options: nosniff
      const xcto = getHeader('X-Content-Type-Options');
      if (xcto?.toLowerCase() !== 'nosniff' && !trusted) {
        findings.push({
          type: 'MISSING_X_CONTENT_TYPE_OPTIONS',
          severity: Severity.LOW,
          confidence: 1.0,
          description: `X-Content-Type-Options header is missing or not set to 'nosniff' on ${finalUrl}.`,
          location: hostname,
        });
      }

      // Information Disclosure: Downrank or Suppress for common infra
      const server = getHeader('Server');
      const COMMON_SERVERS = ['cloudflare', 'gws', 'nginx', 'apache', 'google', 'github.com'];
      if (server) {
        const isCommon = COMMON_SERVERS.some((s) => server.toLowerCase().includes(s));
        const hasVersion = /\d/.test(server);

        if (hasVersion || (!isCommon && !trusted)) {
          findings.push({
            type: 'EXPOSED_SERVER_HEADER',
            severity: Severity.INFO,
            confidence: hasVersion ? 1.0 : 0.8,
            description: `Server header is exposed: ${server}`,
            location: hostname,
          });
        }
      }

      const xpb = getHeader('X-Powered-By');
      if (xpb && !trusted) {
        findings.push({
          type: 'EXPOSED_X_POWERED_BY',
          severity: Severity.INFO,
          confidence: 1.0,
          description: `X-Powered-By header is exposed: ${xpb}`,
          location: hostname,
        });
      }
    } catch (err: any) {
      console.error(`[HeadersChecker] Error scanning ${url}: ${err.message}`);
    }

    return { checkerName: 'HeadersChecker', findings };
  }
```

## File: src/checkers/malware.checker.ts

### src.checkers.malware.checker.MalwareChecker (lines 7-36)
```typescript
Class: MalwareChecker
Inheritance: 
Docstring: N/A
Methods:

```

### src.checkers.malware.checker.MalwareChecker.run (lines 8-35)
```typescript
async run(url: string): Promise<CheckResult> {
    const findings: CheckResult['findings'] = [];
    const hostname = new URL(url).hostname;
    const apiKey = process.env.GOOGLE_SAFE_BROWSING_KEY;

    if (!apiKey) {
      // Configuration errors are INFRA errors, not findings
      console.warn(`[MalwareChecker] Google Safe Browsing API key is missing. Check .env.`);
      return { checkerName: 'MalwareChecker', findings };
    }

    try {
      const matches = await GoogleSafeBrowsing.findMatches(url, apiKey);
      if (matches.length > 0) {
        findings.push({
          type: 'MALWARE_DETECTED',
          severity: Severity.CRITICAL,
          confidence: 1.0,
          description: `Google Safe Browsing found threats: ${matches.map((m) => m.threatType).join(', ')}`,
          location: url,
        });
      }
    } catch (err: any) {
      console.error(`[MalwareChecker] Error: ${err.message}`);
    }

    return { checkerName: 'MalwareChecker', findings };
  }
```

## File: src/checkers/ssl.checker.ts

### src.checkers.ssl.checker.SSLChecker (lines 6-96)
```typescript
Class: SSLChecker
Inheritance: 
Docstring: N/A
Methods:

```

### src.checkers.ssl.checker.SSLChecker.run (lines 7-95)
```typescript
async run(url: string): Promise<CheckResult> {
    const findings: CheckResult['findings'] = [];
    const hostname = new URL(url).hostname;
    const trusted = isTrustedDomain(hostname);

    return new Promise((resolve) => {
      console.log(`[SSLChecker] Checking certificate for ${hostname}...`);

      const socket = tls.connect(
        443,
        hostname,
        { servername: hostname, timeout: 5000 },
        () => {
          const cert = socket.getPeerCertificate(true);
          socket.end();

          if (!cert || Object.keys(cert).length === 0) {
            findings.push({
              type: 'MISSING_SSL',
              severity: Severity.HIGH,
              confidence: 1.0,
              description: 'No SSL certificate found on port 443.',
            });
            return resolve({ checkerName: 'SSLChecker', findings });
          }

          const validTo = new Date(cert.valid_to).getTime();
          const now = Date.now();
          const daysToExpiry = Math.floor((validTo - now) / (1000 * 60 * 60 * 24));

          if (daysToExpiry < 0) {
            findings.push({
              type: 'EXPIRED_CERT',
              severity: Severity.CRITICAL,
              confidence: 1.0,
              description: `SSL certificate expired on ${cert.valid_to}.`,
              location: hostname,
            });
          } else if (daysToExpiry < 30) {
            findings.push({
              type: 'EXPIRY_WARNING',
              severity: Severity.HIGH,
              confidence: 1.0,
              description: `SSL certificate will expire in ${daysToExpiry} days (on ${cert.valid_to}).`,
              location: hostname,
            });
          } else if (daysToExpiry < 90) {
            findings.push({
              type: 'EXPIRY_INFO',
              severity: Severity.INFO,
              confidence: 1.0,
              description: `SSL certificate will expire in ${daysToExpiry} days.`,
              location: hostname,
            });
          }

          resolve({ checkerName: 'SSLChecker', findings });
        },
      );

      socket.on('error', (err) => {
        if (!trusted) {
          findings.push({
            type: 'SSL_ERROR',
            severity: Severity.HIGH,
            confidence: 1.0,
            description: `Failed to connect for SSL check: ${err.message}`,
            location: hostname,
          });
        }
        socket.destroy();
        resolve({ checkerName: 'SSLChecker', findings });
      });

      socket.on('timeout', () => {
        if (!trusted) {
          findings.push({
            type: 'SSL_TIMEOUT',
            severity: Severity.MEDIUM,
            confidence: 1.0,
            description: 'Timeout while connecting for SSL check.',
            location: hostname,
          });
        }
        socket.destroy();
        resolve({ checkerName: 'SSLChecker', findings });
      });
    });
  }
```

## File: src/checkers/types.ts

### src.checkers.types.FindingResult (lines 9-15)
```typescript
interface FindingResult {
  type: string;
  severity: Severity;
  description: string;
  location?: string;
  confidence: number; // 0 to 1
}
```

### src.checkers.types.CheckResult (lines 17-20)
```typescript
interface CheckResult {
  checkerName: string;
  findings: FindingResult[];
}
```

### src.checkers.types.Checker (lines 22-24)
```typescript
interface Checker {
  run(url: string): Promise<CheckResult>;
}
```

## File: src/cli/commands/generate.ts

### src.cli.commands.generate.registerGenerateCommand (lines 7-43)
```typescript
function registerGenerateCommand(program: Command) {
  program
    .command("generate [rootDir]")
    .description("Generate CODEBASE.md context file")
    .option("--output <path>", "Output file path")
    .option("--compact", "Force compact mode (containers only)")
    .option("--full", "Force full mode regardless of token count")
    .option("--budget <tokens>", "Token threshold for auto-compact", "80000")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const config = await loadConfig(rootDir);
      
      const outputPath = options.output || config.outputFile || "CODEBASE.md";
      const budget = parseInt(options.budget || config.budget);
      const mode = options.compact ? "compact" : (options.full ? "full" : "auto");

      console.error(chalk.cyan(`Generating context to ${outputPath}...`));
      
      const result = await generateFullContext(
        path.join(rootDir, ".context-engine/graph.db"),
        path.join(rootDir, outputPath),
        budget,
        mode
      );

      console.error(chalk.green(`✓ Context generated successfully.`));
      console.error(`- Tokens: ${result.tokens}`);
      console.error(`- Mode: ${result.mode}`);

      // 9.5 Token Efficiency
      const db = new Database(path.join(rootDir, ".context-engine/graph.db"));
      const allChunks = db.prepare("SELECT raw_text FROM chunks").all() as { raw_text: string }[];
      const totalSourceTokens = allChunks.reduce((sum, c) => sum + countTokens(c.raw_text), 0);
      const efficiency = ((result.tokens / totalSourceTokens) * 100).toFixed(1);
      console.error(`- Efficiency: ${efficiency}% of total indexed code`);
    });
}
```

## File: src/cli/commands/index.ts

### src.cli.commands.index.registerIndexCommand (lines 12-78)
```typescript
function registerIndexCommand(program: Command) {
  program
    .command("index [rootDir]")
    .description("Index the codebase (chunking, graph, and optionally embeddings)")
    .option("--with-embeddings", "Generate Gemini embeddings and build HNSW index")
    .option("--force", "Re-index all files regardless of hash manifest")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const start = Date.now();

      console.error(chalk.cyan(`Indexing ${rootDir}...`));

      // 1. Walk & Hash
      const files = await walkProject(rootDir);
      console.error(chalk.green(`✓ Found ${files.length} changed files.`));

      const symbolTable = new SymbolTable();
      const graphStore = new GraphStore();
      const allChunks = [];
      const allRefs = [];

      // 2. Parse & Chunk
      for (const file of files) {
        const { chunks, refs } = await chunkFile(file);
        allChunks.push(...chunks);
        allRefs.push(...refs);
        for (const chunk of chunks) {
          symbolTable.addChunk(chunk);
        }
      }

      // 3. Resolve Graph
      const resolver = new EdgeResolver(symbolTable);
      const edges = resolver.resolveEdges(allRefs, allChunks);
      
      graphStore.insertChunks(allChunks);
      graphStore.insertEdges(edges);
      graphStore.insertUnresolvedRefs(allRefs);

      // 4. Embeddings
      let embeddingCount = 0;
      if (options.withEmbeddings) {
        console.error(chalk.cyan("Generating embeddings..."));
        const embeddings = await embedChunks(allChunks);
        embeddingCount = embeddings.length;
        const vectorStore = new VectorStore();
        await vectorStore.init();
        await vectorStore.addChunks(embeddings);
        await vectorStore.save();
      }

      // 5. Manifest update
      const manifest = { files: {} as Record<string, string> };
      for (const file of files) {
        manifest.files[file.relativePath] = file.hash;
      }
      await saveManifest(rootDir, manifest);

      const duration = ((Date.now() - start) / 1000).toFixed(2);
      console.error(chalk.bold.green("\nIndex Summary:"));
      console.error(`- Files scanned: ${files.length}`);
      console.error(`- Chunks extracted: ${allChunks.length}`);
      console.error(`- Graph edges built: ${edges.length}`);
      if (options.withEmbeddings) console.error(`- Embeddings generated: ${embeddingCount}`);
      console.error(`- Time taken: ${duration}s`);
    });
}
```

## File: src/cli/commands/query.ts

### src.cli.commands.query.registerQueryCommand (lines 7-52)
```typescript
function registerQueryCommand(program: Command) {
  program
    .command("query <query>")
    .description("Retrieve relevant context for a query")
    .option("--file <path>", "Anchor retrieval to a specific file")
    .option("--budget <tokens>", "Token budget for assembled context", "16000")
    .option("--top-k <n>", "Number of vector search candidates", "20")
    .option("--format <fmt>", "Output format: text or json", "text")
    .action(async (query, options) => {
      const rootDir = process.cwd();
      const config = await loadConfig(rootDir);
      const db = new Database(".context-engine/graph.db");

      const queryOptions = {
        tokenBudget: parseInt(options.budget || config.queryBudget),
        topK: parseInt(options.topK || config.topK),
        anchorFile: options.file,
        weights: config.scoringWeights!,
      };

      try {
        const context = await retrieveContext(query, queryOptions, db);
        if (options.format === "json") {
          console.log(JSON.stringify({ query, context }));
        } else {
          console.log(context);
          
          // 9.5 Token Efficiency
          const { countTokens } = await import("../../utils/tokenCounter.js");
          const retrievalTokens = countTokens(context);
          const outputPath = path.join(rootDir, config.outputFile || "CODEBASE.md");
          try {
            const staticContent = await fs.readFile(outputPath, "utf-8");
            const staticTokens = countTokens(staticContent);
            const efficiency = ((retrievalTokens / staticTokens) * 100).toFixed(1);
            process.stderr.write(`- Retrieval Efficiency: ${efficiency}% of static context (${retrievalTokens} / ${staticTokens} tokens)\n`);
          } catch {
            process.stderr.write(`- Retrieval Tokens: ${retrievalTokens}\n`);
          }
        }
      } catch (error) {
        process.stderr.write(`Query failed: ${error}\n`);
        process.exit(1);
      }
    });
}
```

## File: src/cli/commands/watch.ts

### src.cli.commands.watch.registerWatchCommand (lines 10-46)
```typescript
function registerWatchCommand(program: Command) {
  program
    .command("watch [rootDir]")
    .description("Watch the project and re-index on changes")
    .option("--with-embeddings", "Update embeddings on file changes")
    .option("--regen-threshold <n>", "Changed files to trigger regen", "5")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      console.error(chalk.cyan(`Watching ${rootDir} for changes...`));

      const watcher = chokidar.watch(rootDir, {
        ignored: /node_modules|\.git|\.next|dist|build|out/,
        persistent: true,
        ignoreInitial: true,
      });

      let changedCount = 0;
      const threshold = parseInt(options.regenThreshold);

      watcher.on("change", async (filePath) => {
        const relativePath = path.relative(rootDir, filePath);
        console.error(chalk.dim(`File changed: ${relativePath}`));
        
        // Quick re-index logic
        // For simplicity in this CLI stub, we just log it.
        // In a real implementation we'd call the index logic for this single file.
        changedCount++;
        
        if (changedCount >= threshold) {
          console.error(chalk.yellow(`Threshold reached (${threshold} files). Recommendation: Run 'generate' command.`));
          changedCount = 0;
        }
      });

      watcher.on("error", (error) => console.error(chalk.red(`Watcher error: ${error}`)));
    });
}
```

## File: src/cli/index.ts

### src.cli.index.pkg (lines 10-10)
```typescript
const pkg = JSON.parse(await fs.readFile(new URL("../../package.json", import.meta.url), "utf-8"));
```

### src.cli.index.program (lines 12-12)
```typescript
const program = new Command();
```

## File: src/db.ts

### src.db.pool (lines 6-8)
```typescript
const pool = new pg.Pool({
  connectionString: process.env['DATABASE_URL'],
});
```

### src.db.adapter (lines 9-9)
```typescript
const adapter = new PrismaPg(pool);
```

### src.db.prisma (lines 11-11)
```typescript
const prisma = new PrismaClient({ adapter });
```

## File: src/embeddings/geminiClient.ts

### src.embeddings.geminiClient.genAI (lines 5-5)
```typescript
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
```

### src.embeddings.geminiClient.model (lines 6-6)
```typescript
const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
```

### src.embeddings.geminiClient.EmbeddedChunk (lines 8-11)
```typescript
interface EmbeddedChunk {
  chunkId: string;
  vector: number[];
}
```

### src.embeddings.geminiClient.requestTimestamps (lines 14-14)
```typescript
let requestTimestamps: number[] = [];
```

### src.embeddings.geminiClient.rateLimit (lines 16-32)
```typescript
async function rateLimit() {
  const now = Date.now();
  // Remove timestamps older than 60 seconds
  requestTimestamps = requestTimestamps.filter(t => now - t < 60000);

  if (requestTimestamps.length >= 100) {
    const oldest = requestTimestamps[0]!;
    const waitTime = 60000 - (now - oldest);
    if (waitTime > 0) {
      console.log(`Rate limit reached. Sleeping for ${Math.ceil(waitTime / 1000)}s...`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
    return rateLimit(); // Recurse to re-check
  }

  requestTimestamps.push(Date.now());
}
```

### src.embeddings.geminiClient.normalize (lines 34-38)
```typescript
function normalize(vector: number[]): number[] {
  const norm = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
  if (norm === 0) return vector;
  return vector.map(val => val / norm);
}
```

### src.embeddings.geminiClient.embedChunks (lines 43-76)
```typescript
async function embedChunks(chunks: Chunk[]): Promise<EmbeddedChunk[]> {
  const results: EmbeddedChunk[] = [];
  const batchSize = 100;

  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize);
    
    await rateLimit();

    try {
      const response = await model.batchEmbedContents({
        requests: batch.map(chunk => ({
          content: { role: "user", parts: [{ text: chunk.rawText }] },
          taskType: "RETRIEVAL_DOCUMENT" as any,
          title: chunk.fqn,
        })),
      });

      if (response.embeddings) {
        response.embeddings.forEach((emb, index) => {
          results.push({
            chunkId: batch[index]!.id,
            vector: normalize(emb.values),
          });
        });
      }
    } catch (error) {
      console.error("Embedding batch failed:", error);
      // In a real app, we might want to retry or handle this better
    }
  }

  return results;
}
```

### src.embeddings.geminiClient.embedQuery (lines 81-90)
```typescript
async function embedQuery(query: string): Promise<number[]> {
  await rateLimit();

  const response = await model.embedContent({
    content: { role: "user", parts: [{ text: query }] },
    taskType: "RETRIEVAL_QUERY" as any,
  });

  return normalize(response.embedding.values);
}
```

## File: src/embeddings/hnswIndex.ts

### src.embeddings.hnswIndex.INDEX_PATH (lines 6-6)
```typescript
const INDEX_PATH = ".context-engine/vectors.bin";
```

### src.embeddings.hnswIndex.META_PATH (lines 7-7)
```typescript
const META_PATH = ".context-engine/vectors_meta.json";
```

### src.embeddings.hnswIndex.DIMENSION (lines 8-8)
```typescript
const DIMENSION = 768;
```

### src.embeddings.hnswIndex.VectorMeta (lines 10-14)
```typescript
interface VectorMeta {
  labels: Record<number, string>; // label -> chunkId
  chunkIdToLabel: Record<string, number>; // chunkId -> label
  nextLabel: number;
}
```

### src.embeddings.hnswIndex.VectorStore (lines 16-110)
```typescript
Class: VectorStore
Inheritance: 
Docstring: N/A
Methods:

```

### src.embeddings.hnswIndex.VectorStore.index (lines 17-17)
```typescript
private index: hnswlib.HierarchicalNSW
```

### src.embeddings.hnswIndex.VectorStore.meta (lines 18-18)
```typescript
private meta: VectorMeta
```

### src.embeddings.hnswIndex.VectorStore.constructor (lines 20-27)
```typescript
constructor(maxElements: number = 10000) {
    this.index = new hnswlib.HierarchicalNSW("ip", DIMENSION);
    this.meta = {
      labels: {},
      chunkIdToLabel: {},
      nextLabel: 0,
    };
  }
```

### src.embeddings.hnswIndex.VectorStore.init (lines 32-45)
```typescript
public async init() {
    try {
      if (await this.exists(INDEX_PATH)) {
        await this.index.readIndex(INDEX_PATH);
        const metaContent = await fs.readFile(META_PATH, "utf-8");
        this.meta = JSON.parse(metaContent);
      } else {
        this.index.initIndex(10000); // Default max elements
      }
    } catch (error) {
      console.warn("Failed to load existing index, initializing new one.", error);
      this.index.initIndex(10000);
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.exists (lines 47-54)
```typescript
private async exists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.addChunks (lines 59-73)
```typescript
public async addChunks(embeddedChunks: EmbeddedChunk[]) {
    for (const ec of embeddedChunks) {
      // If chunk already exists, mark old one as deleted
      if (this.meta.chunkIdToLabel[ec.chunkId] !== undefined) {
        const oldLabel = this.meta.chunkIdToLabel[ec.chunkId]!;
        this.index.markDelete(oldLabel);
      }

      const label = this.meta.nextLabel++;
      this.index.addPoint(ec.vector, label);
      
      this.meta.labels[label] = ec.chunkId;
      this.meta.chunkIdToLabel[ec.chunkId] = label;
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.removeChunks (lines 78-87)
```typescript
public removeChunks(chunkIds: string[]) {
    for (const id of chunkIds) {
      const label = this.meta.chunkIdToLabel[id];
      if (label !== undefined) {
        this.index.markDelete(label);
        delete this.meta.labels[label];
        delete this.meta.chunkIdToLabel[id];
      }
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.save (lines 92-98)
```typescript
public async save() {
    const dir = path.dirname(INDEX_PATH);
    await fs.mkdir(dir, { recursive: true });
    
    await this.index.writeIndex(INDEX_PATH);
    await fs.writeFile(META_PATH, JSON.stringify(this.meta, null, 2), "utf-8");
  }
```

### src.embeddings.hnswIndex.VectorStore.search (lines 103-109)
```typescript
public search(queryVector: number[], k: number = 10) {
    const results = this.index.searchKnn(queryVector, k);
    return results.neighbors.map((label, i) => ({
      chunkId: this.meta.labels[label],
      score: results.distances[i],
    }));
  }
```

## File: src/generator/fileGenerator.ts

### src.generator.fileGenerator.generateFullContext (lines 8-39)
```typescript
async function generateFullContext(dbPath: string, outputPath: string, budget: number, mode: "full" | "compact" | "auto") {
  const db = new Database(dbPath);
  const chunks = db.prepare("SELECT * FROM chunks ORDER BY file_path, start_line").all() as any[];

  let content = "# Project Context\n\n";
  const filesMap = new Map<string, any[]>();
  for (const c of chunks) {
    if (!filesMap.has(c.file_path)) filesMap.set(c.file_path, []);
    filesMap.get(c.file_path)!.push(c);
  }

  for (const [filePath, fileChunks] of Array.from(filesMap.entries())) {
    content += `## File: ${filePath}\n\n`;
    for (const c of fileChunks) {
      if (mode === "compact" && c.chunk_type !== "class_container" && c.chunk_level !== "top_level") continue;
      
      content += `### ${c.fqn} (lines ${c.start_line}-${c.end_line})\n`;
      content += "```" + c.language + "\n";
      content += c.raw_text + "\n";
      content += "```\n\n";
    }
  }

  const tokens = countTokens(content);
  if (mode === "auto" && tokens > budget) {
    // If auto mode and over budget, re-run in compact mode
    return generateFullContext(dbPath, outputPath, budget, "compact");
  }

  await fs.writeFile(outputPath, content, "utf-8");
  return { tokens, mode: mode === "auto" ? "full" : mode };
}
```

## File: src/git/gitContext.ts

### src.git.gitContext.getRecentChanges (lines 6-14)
```typescript
function getRecentChanges(limit: number = 20): string[] {
  try {
    const output = execSync(`git log -n ${limit} --name-only --pretty=format:`, { encoding: "utf-8" });
    const files = output.split("\n").map(f => f.trim()).filter(Boolean);
    return Array.from(new Set(files));
  } catch (error) {
    return [];
  }
}
```

## File: src/graph/edgeResolver.ts

### src.graph.edgeResolver.EdgeResolver (lines 4-70)
```typescript
Class: EdgeResolver
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.edgeResolver.EdgeResolver.constructor (lines 5-5)
```typescript
constructor(private symbolTable: SymbolTable) {}
```

### src.graph.edgeResolver.EdgeResolver.resolveEdges (lines 10-43)
```typescript
public resolveEdges(unresolvedRefs: UnresolvedRef[], allChunks: Chunk[]): Edge[] {
    const edges: Edge[] = [];
    
    // Group chunks by file for faster per-file lookup
    const chunksByFile = new Map<string, Chunk[]>();
    for (const chunk of allChunks) {
      if (!chunksByFile.has(chunk.filePath)) chunksByFile.set(chunk.filePath, []);
      chunksByFile.get(chunk.filePath)!.push(chunk);
    }

    // Prepare a mapping of short names to list of chunk IDs globally
    const globalShortNameMap = new Map<string, string[]>();
    for (const [fqn, meta] of this.symbolTable.globalTable) {
      const shortName = fqn.split(".").pop()!;
      if (!globalShortNameMap.has(shortName)) globalShortNameMap.set(shortName, []);
      globalShortNameMap.get(shortName)!.push(meta.chunkId);
    }

    for (const ref of unresolvedRefs) {
      const fromChunk = allChunks.find(c => c.id === ref.fromChunkId);
      if (!fromChunk) continue;

      const targetId = this.resolveRef(ref, fromChunk, globalShortNameMap);
      if (targetId) {
        edges.push({
          fromChunkId: ref.fromChunkId,
          toChunkId: targetId,
          edgeType: "calls", // Default for now
        });
      }
    }

    return edges;
  }
```

### src.graph.edgeResolver.EdgeResolver.resolveRef (lines 45-69)
```typescript
private resolveRef(ref: UnresolvedRef, fromChunk: Chunk, globalShortNameMap: Map<string, string[]>): string | null {
    const raw = ref.rawReference;

    // 1. Imports (Placeholder: for now we skip complex import resolution)
    
    // 2. Per-file symbol table (internal short name match)
    const fileMap = this.symbolTable.perFileTable.get(fromChunk.filePath);
    if (fileMap && fileMap.has(raw)) {
      return fileMap.get(raw)!;
    }

    // 3. Global symbol table (direct FQN match)
    const globalMeta = this.symbolTable.globalTable.get(raw);
    if (globalMeta) {
      return globalMeta.chunkId;
    }

    // 4. Globally unique short name match
    const matches = globalShortNameMap.get(raw);
    if (matches && matches.length === 1) {
      return matches[0]!;
    }

    return null;
  }
```

## File: src/graph/graphStore.ts

### src.graph.graphStore.GraphStore (lines 4-126)
```typescript
Class: GraphStore
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.graphStore.GraphStore.db (lines 5-5)
```typescript
private db: Database.Database
```

### src.graph.graphStore.GraphStore.constructor (lines 7-10)
```typescript
constructor(dbPath: string = ".context-engine/graph.db") {
    this.db = new Database(dbPath);
    this.init();
  }
```

### src.graph.graphStore.GraphStore.init (lines 12-46)
```typescript
private init() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS chunks (
        id TEXT PRIMARY KEY,
        fqn TEXT NOT NULL,
        short_name TEXT NOT NULL,
        chunk_type TEXT NOT NULL,
        chunk_level TEXT NOT NULL,
        parent_id TEXT,
        file_path TEXT NOT NULL,
        start_line INTEGER NOT NULL,
        end_line INTEGER NOT NULL,
        raw_text TEXT NOT NULL,
        docstring TEXT,
        exported INTEGER NOT NULL,
        language TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS edges (
        from_chunk_id TEXT NOT NULL,
        to_chunk_id TEXT NOT NULL,
        edge_type TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS unresolved_refs (
        chunk_id TEXT NOT NULL,
        raw_reference TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_chunks_fqn ON chunks(fqn);
      CREATE INDEX IF NOT EXISTS idx_chunks_file ON chunks(file_path);
      CREATE INDEX IF NOT EXISTS idx_edges_from ON edges(from_chunk_id);
      CREATE INDEX IF NOT EXISTS idx_edges_to ON edges(to_chunk_id);
    `);
  }
```

### src.graph.graphStore.GraphStore.clear (lines 51-53)
```typescript
public clear() {
    this.db.exec("DELETE FROM chunks; DELETE FROM edges; DELETE FROM unresolved_refs;");
  }
```

### src.graph.graphStore.GraphStore.insertChunks (lines 58-85)
```typescript
public insertChunks(chunks: Chunk[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO chunks (id, fqn, short_name, chunk_type, chunk_level, parent_id, file_path, start_line, end_line, raw_text, docstring, exported, language)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((items: Chunk[]) => {
      for (const item of items) {
        insert.run(
          item.id,
          item.fqn,
          item.shortName,
          item.chunkType,
          item.chunkLevel,
          item.parentId,
          item.filePath,
          item.startLine,
          item.endLine,
          item.rawText,
          item.docstring,
          item.exported ? 1 : 0,
          item.language
        );
      }
    });

    transaction(chunks);
  }
```

### src.graph.graphStore.GraphStore.insertEdges (lines 90-103)
```typescript
public insertEdges(edges: Edge[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO edges (from_chunk_id, to_chunk_id, edge_type)
      VALUES (?, ?, ?)
    `);

    const transaction = this.db.transaction((items: Edge[]) => {
      for (const item of items) {
        insert.run(item.fromChunkId, item.toChunkId, item.edgeType);
      }
    });

    transaction(edges);
  }
```

### src.graph.graphStore.GraphStore.insertUnresolvedRefs (lines 108-121)
```typescript
public insertUnresolvedRefs(refs: UnresolvedRef[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO unresolved_refs (chunk_id, raw_reference)
      VALUES (?, ?)
    `);

    const transaction = this.db.transaction((items: UnresolvedRef[]) => {
      for (const item of items) {
        insert.run(item.fromChunkId, item.rawReference);
      }
    });

    transaction(refs);
  }
```

### src.graph.graphStore.GraphStore.getDb (lines 123-125)
```typescript
public getDb(): Database.Database {
    return this.db;
  }
```

## File: src/graph/symbolTable.ts

### src.graph.symbolTable.SymbolMetadata (lines 3-6)
```typescript
interface SymbolMetadata {
  chunkId: string;
  filePath: string;
}
```

### src.graph.symbolTable.SymbolTable (lines 8-40)
```typescript
Class: SymbolTable
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.symbolTable.SymbolTable.globalTable (lines 10-10)
```typescript
public globalTable = new Map<string, SymbolMetadata>()
```

### src.graph.symbolTable.SymbolTable.perFileTable (lines 13-13)
```typescript
public perFileTable = new Map<string, Map<string, string>>()
```

### src.graph.symbolTable.SymbolTable.addChunk (lines 18-31)
```typescript
public addChunk(chunk: Chunk) {
    // Add to global table
    this.globalTable.set(chunk.fqn, {
      chunkId: chunk.id,
      filePath: chunk.filePath,
    });

    // Add to per-file table
    if (!this.perFileTable.has(chunk.filePath)) {
      this.perFileTable.set(chunk.filePath, new Map<string, string>());
    }
    const fileMap = this.perFileTable.get(chunk.filePath)!;
    fileMap.set(chunk.shortName, chunk.id);
  }
```

### src.graph.symbolTable.SymbolTable.clear (lines 36-39)
```typescript
public clear() {
    this.globalTable.clear();
    this.perFileTable.clear();
  }
```

## File: src/graph/traversal.ts

### src.graph.traversal.getDependencies (lines 7-47)
```typescript
function getDependencies(
  chunkId: string,
  depth: number,
  edgeTypes: EdgeType[],
  db: Database
): Chunk[] {
  const result: Chunk[] = [];
  const visited = new Set<string>();
  let queue: { id: string; currentDepth: number }[] = [{ id: chunkId, currentDepth: 0 }];

  const edgeTypesList = edgeTypes.map(t => `'${t}'`).join(",");

  while (queue.length > 0) {
    const { id, currentDepth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    // Get the chunk details
    const chunk = db.prepare("SELECT * FROM chunks WHERE id = ?").get(id) as any;
    if (chunk) {
      // Map DB fields to Chunk interface
      result.push(mapDbRowToChunk(chunk));
    }

    if (currentDepth < depth) {
      // Get outbound edges
      const dependencies = db.prepare(`
        SELECT to_chunk_id FROM edges 
        WHERE from_chunk_id = ? AND edge_type IN (${edgeTypesList})
      `).all(id) as { to_chunk_id: string }[];

      for (const dep of dependencies) {
        if (!visited.has(dep.to_chunk_id)) {
          queue.push({ id: dep.to_chunk_id, currentDepth: currentDepth + 1 });
        }
      }
    }
  }

  return result;
}
```

### src.graph.traversal.getDependents (lines 52-91)
```typescript
function getDependents(
  chunkId: string,
  depth: number,
  edgeTypes: EdgeType[],
  db: Database
): Chunk[] {
  const result: Chunk[] = [];
  const visited = new Set<string>();
  let queue: { id: string; currentDepth: number }[] = [{ id: chunkId, currentDepth: 0 }];

  const edgeTypesList = edgeTypes.map(t => `'${t}'`).join(",");

  while (queue.length > 0) {
    const { id, currentDepth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    // Get the chunk details
    const chunk = db.prepare("SELECT * FROM chunks WHERE id = ?").get(id) as any;
    if (chunk) {
      result.push(mapDbRowToChunk(chunk));
    }

    if (currentDepth < depth) {
      // Get inbound edges
      const dependents = db.prepare(`
        SELECT from_chunk_id FROM edges 
        WHERE to_chunk_id = ? AND edge_type IN (${edgeTypesList})
      `).all(id) as { from_chunk_id: string }[];

      for (const dep of dependents) {
        if (!visited.has(dep.from_chunk_id)) {
          queue.push({ id: dep.from_chunk_id, currentDepth: currentDepth + 1 });
        }
      }
    }
  }

  return result;
}
```

### src.graph.traversal.mapDbRowToChunk (lines 93-109)
```typescript
function mapDbRowToChunk(row: any): Chunk {
  return {
    id: row.id,
    fqn: row.fqn,
    shortName: row.short_name,
    chunkType: row.chunk_type,
    chunkLevel: row.chunk_level,
    parentId: row.parent_id,
    filePath: row.file_path,
    startLine: row.start_line,
    endLine: row.end_line,
    rawText: row.raw_text,
    docstring: row.docstring,
    exported: !!row.exported,
    language: row.language,
  };
}
```

## File: src/index.ts

### src.index.app (lines 13-13)
```typescript
const app = new Hono();
```

### src.index.JWT_SECRET (lines 19-19)
```typescript
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
```

### src.index.authMiddleware (lines 22-25)
```typescript
const authMiddleware = jwt({
  secret: JWT_SECRET,
  alg: 'HS256',
});
```

### src.index.registerSchema (lines 29-33)
```typescript
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().optional(),
});
```

### src.index.{ email, password, name } (lines 36-36)
```typescript
const { email, password, name } = c.req.valid('json');
```

### src.index.existing (lines 38-40)
```typescript
const existing = await prisma.user.findUnique({
    where: { email },
  });
```

### src.index.hashedPassword (lines 46-46)
```typescript
const hashedPassword = await bcrypt.hash(password, 10);
```

### src.index.user (lines 48-54)
```typescript
const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
    },
  });
```

### src.index.loginSchema (lines 60-63)
```typescript
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});
```

### src.index.{ email, password } (lines 66-66)
```typescript
const { email, password } = c.req.valid('json');
```

### src.index.payload (lines 76-79)
```typescript
const payload = {
    userId: user.id,
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24, // 24 hours
  };
```

### src.index.token (lines 81-81)
```typescript
const token = await sign(payload, JWT_SECRET);
```

### src.index.siteSchema (lines 88-92)
```typescript
const siteSchema = z.object({
  url: z.string().url(),
  name: z.string(),
  scanFrequency: z.number().min(1).optional(),
});
```

### src.index.userId (lines 96-96)
```typescript
const userId = payload.userId;
```

### src.index.{ url, name, scanFrequency } (lines 97-97)
```typescript
const { url, name, scanFrequency } = c.req.valid('json');
```

### src.index.site (lines 99-107)
```typescript
const site = await prisma.site.create({
    data: {
      url,
      name,
      userId,
      scanFrequency: scanFrequency || 24,
      nextScanAt: new Date(), // First scan should be soon/now
    },
  });
```

### src.index.siteId (lines 114-114)
```typescript
const siteId = c.req.param('id');
```

### src.index.scan (lines 127-132)
```typescript
const scan = await prisma.scan.create({
    data: {
      siteId,
      status: 'PENDING',
    },
  });
```

### src.index.scanId (lines 142-142)
```typescript
const scanId = c.req.param('id');
```

### src.index.sites (lines 166-176)
```typescript
const sites = await prisma.site.findMany({
    where: { userId },
    include: {
      scans: {
        orderBy: { createdAt: 'desc' },
        take: 1,
        include: { findings: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
```

### src.index.scans (lines 195-199)
```typescript
const scans = await prisma.scan.findMany({
    where: { siteId },
    include: { findings: true },
    orderBy: { createdAt: 'desc' },
  });
```

### src.index.port (lines 228-228)
```typescript
const port = Number(3001);
```

## File: src/lib/reputation.ts

### src.lib.reputation.TRUSTED_DOMAINS (lines 1-14)
```typescript
const TRUSTED_DOMAINS = [
  'google.com',
  'www.google.com',
  'facebook.com',
  'www.facebook.com',
  'github.com',
  'www.github.com',
  'microsoft.com',
  'www.microsoft.com',
  'apple.com',
  'www.apple.com',
  'amazon.com',
  'www.amazon.com',
];
```

### src.lib.reputation.isTrustedDomain (lines 16-20)
```typescript
function isTrustedDomain(hostname: string): boolean {
  return TRUSTED_DOMAINS.some(
    (d) => hostname === d || hostname.endsWith(`.${d}`),
  );
}
```

### src.lib.reputation.isHSTSPreloaded (lines 26-29)
```typescript
function isHSTSPreloaded(hostname: string): boolean {
  const preloaded = ['google.com', 'github.com', 'facebook.com', 'microsoft.com'];
  return preloaded.some((d) => hostname === d || hostname.endsWith(`.${d}`));
}
```

## File: src/lib/safebrowsing.ts

### src.lib.safebrowsing.SafeBrowsingMatch (lines 1-6)
```typescript
interface SafeBrowsingMatch {
  threatType: string;
  platformType: string;
  threatEntryType: string;
  url: string;
}
```

### src.lib.safebrowsing.GoogleSafeBrowsing (lines 8-48)
```typescript
Class: GoogleSafeBrowsing
Inheritance: 
Docstring: N/A
Methods:

```

### src.lib.safebrowsing.GoogleSafeBrowsing.API_URL (lines 9-9)
```typescript
private static API_URL = 'https://safebrowsing.googleapis.com/v4/threatMatches:find'
```

### src.lib.safebrowsing.GoogleSafeBrowsing.findMatches (lines 11-47)
```typescript
static async findMatches(url: string, apiKey: string): Promise<SafeBrowsingMatch[]> {
    try {
      const resp = await fetch(`${this.API_URL}?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          client: {
            clientId: 'Cybersecurity-saas',
            clientVersion: '1.0.0',
          },
          threatInfo: {
            threatTypes: [
              'MALWARE',
              'SOCIAL_ENGINEERING',
              'UNWANTED_SOFTWARE',
              'POTENTIALLY_HARMFUL_APPLICATION',
            ],
            platformTypes: ['ANY_PLATFORM'],
            threatEntryTypes: ['URL'],
            threatEntries: [{ url }],
          },
        }),
      });

      if (!resp.ok) {
        throw new Error(`Google Safe Browsing API error: ${resp.status}`);
      }

      const data = (await resp.json()) as { matches?: SafeBrowsingMatch[] };
      return data.matches || [];
    } catch (err: any) {
      console.error(`[SafeBrowsing] Error: ${err.message}`);
      return [];
    }
  }
```

## File: src/notification_worker.ts

### src.notification_worker.connection (lines 6-8)
```typescript
const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null,
});
```

### src.notification_worker.transporter (lines 10-16)
```typescript
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USERNAME,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});
```

### src.notification_worker.templates (lines 18-27)
```typescript
const templates: Record<string, string> = {
  MISSING_HSTS: 'Ensures your site only uses HTTPS. Without it, attackers can downgrade your connection.',
  MISSING_CSP: 'Helps prevent script-injection attacks (XSS). Your site currently has no policy.',
  WEAK_CSP: 'Your security policy is too broad and may be easily bypassed by attackers.',
  EXPIRED_CERT: '🚨 Your SSL certificate is expired! Browsers will block your visitors.',
  MALWARE_DETECTED: '🚨 CRITICAL: Google Safe Browsing found malicious software on your domain.',
  EXPOSED_FILE: '⚠️ Sensitive file exposure! We found an internal file reachable by the public.',
  MISSING_SPF: 'Missing SPF record makes your domain an easy target for email impersonation.',
  MISSING_DMARC: 'Without DMARC, you cannot track or enforce who is sending emails as your domain.',
};
```

### src.notification_worker.notificationWorker (lines 29-96)
```typescript
const notificationWorker = new Worker(
  'notify-queue',
  async (job) => {
    const { scanId, siteUrl, userId } = job.data;
    console.log(`[NotificationWorker] Processing alerts for Scan ${scanId}`);

    const user = await prisma.user.findUnique({ where: { id: userId } });
    const scan = await prisma.scan.findUnique({
      where: { id: scanId },
      include: { findings: true },
    });

    if (!user || !scan) {
      console.error(`[NotificationWorker] User or Scan not found. Skipping.`);
      return;
    }

    const newFindings = scan.findings.filter((f: any) => f.isNew);
    if (newFindings.length === 0) return;

    // Filter for serious findings to avoid email fatigue
    const seriousFindings = newFindings.filter((f: any) =>
      ['CRITICAL', 'HIGH', 'MEDIUM'].includes(f.severity),
    );

    if (seriousFindings.length === 0) {
      console.log(`[NotificationWorker] No serious new findings. Skipping email.`);
      return;
    }

    const findingsTable = seriousFindings
      .map((f: any) => {
        const advice = templates[f.type] || 'Review this finding in your dashboard.';
        return `- [${f.severity}] ${f.type}: ${advice}\n  Location: ${f.location || siteUrl}`;
      })
      .join('\n\n');

    const emailBody = `
Hello ${user.name || 'User'},

Our security scanner just finished a scan of ${siteUrl} and found ${seriousFindings.length} new security issues that require your attention.

New Security Findings:
------------------------------------------------------------
${findingsTable}
------------------------------------------------------------

Score: ${scan.score}/100

Log in to your dashboard to see the full report: http://localhost:3000

Stay safe,
    `;

    try {
      await transporter.sendMail({
        from: `"Antigravity Security" <${process.env.GMAIL_USERNAME}>`,
        to: user.email,
        subject: `🚨 Security Alert: New findings for ${new URL(siteUrl).hostname}`,
        text: emailBody,
      });
      console.log(`[NotificationWorker] Alert email sent to ${user.email}`);
    } catch (err: any) {
      console.error(`[NotificationWorker] Failed to send email: ${err.message}`);
    }
  },
  { connection },
);
```

## File: src/parser/chunker.ts

### src.parser.chunker.parsers (lines 11-11)
```typescript
const parsers: Record<string, Parser> = {};
```

### src.parser.chunker.getParser (lines 13-37)
```typescript
function getParser(language: string): Parser | null {
  if (parsers[language]) return parsers[language];

  const parser = new Parser();
  try {
    switch (language) {
      case "typescript":
        parser.setLanguage(TS.typescript);
        break;
      case "tsx":
        parser.setLanguage(TS.tsx);
        break;
      case "python":
        parser.setLanguage(Python);
        break;
      default:
        return null;
    }
    parsers[language] = parser;
    return parser;
  } catch (error) {
    console.error(`Failed to load grammar for ${language}:`, error);
    return null;
  }
}
```

### src.parser.chunker.generateId (lines 39-41)
```typescript
function generateId(filePath: string, fqn: string): string {
  return createHash("md5").update(`${filePath}:${fqn}`).digest("hex");
}
```

### src.parser.chunker.chunkFile (lines 43-132)
```typescript
async function chunkFile(file: SourceFile): Promise<{ chunks: Chunk[]; refs: UnresolvedRef[] }> {
  const parser = getParser(file.language);
  if (!parser) return { chunks: [], refs: [] };

  const content = await readFile(file.absolutePath, "utf-8");
  const tree = parser.parse(content);
  const root = tree.rootNode;

  const chunks: Chunk[] = [];
  const refs: UnresolvedRef[] = [];

  const langDef = file.language === "python" ? PythonDefinition : TypeScriptDefinition;
  const fileFQNPrefix = getFileFQNPrefix(file.relativePath);

  function processNode(node: Parser.SyntaxNode, parentId: string | null, parentFQN: string) {
    const type = node.type;
    let currentChunk: Chunk | null = null;

    const isContainer = langDef.containerTypes.includes(type);
    const isMember = langDef.memberTypes.includes(type) && parentId !== null;
    const isTopLevel = langDef.topLevelTypes.includes(type) && parentId === null;

    if (isContainer || isMember || isTopLevel) {
      const fqn = langDef.getFQN(node, parentFQN);
      const id = generateId(file.relativePath, fqn);
      const shortName = node.childForFieldName("name")?.text || "anonymous";
      const docstring = langDef.getDocstring(node);
      
      let chunkType: ChunkType = "function";
      if (isContainer) chunkType = "class_container";
      else if (isMember) chunkType = "method";
      else if (type.includes("interface")) chunkType = "interface";
      else if (type.includes("type")) chunkType = "type_definition";
      else if (type.includes("import")) chunkType = "import_block";

      const chunkLevel: ChunkLevel = isMember ? "member" : (isContainer ? "container" : "top_level");

      let rawText = node.text;
      if (isContainer) {
        // Create summary for container
        const extendsClause = node.namedChildren.find(c => c.type === "extends_clause")?.text || "";
        const implementsClause = node.namedChildren.find(c => c.type === "implements_clause")?.text || "";
        const inheritance = [extendsClause, implementsClause].filter(Boolean).join(" ");
        
        const methodsSummary: string[] = [];
        for (const child of node.namedChildren) {
          if (langDef.memberTypes.includes(child.type)) {
            const methodName = child.childForFieldName("name")?.text || "anonymous";
            const methodDoc = langDef.getDocstring(child);
            methodsSummary.push(`- ${methodName}${methodDoc ? `: ${methodDoc}` : ""}`);
          }
        }
        rawText = `Class: ${shortName}\nInheritance: ${inheritance}\nDocstring: ${docstring || "N/A"}\nMethods:\n${methodsSummary.join("\n")}`;
      }

      currentChunk = {
        id,
        fqn,
        shortName,
        chunkType,
        chunkLevel,
        parentId,
        filePath: file.relativePath,
        startLine: node.startPosition.row + 1,
        endLine: node.endPosition.row + 1,
        rawText,
        docstring,
        exported: true, // Simplified
        language: file.language,
      };

      chunks.push(currentChunk);

      // Extract raw references for resolving later
      const nodeRefs = langDef.getReferences(node);
      nodeRefs.forEach(ref => {
        refs.push({ fromChunkId: id, rawReference: ref });
      });
    }

    // Recursively process children
    for (const child of node.namedChildren) {
      processNode(child, currentChunk ? currentChunk.id : parentId, currentChunk ? currentChunk.fqn : parentFQN);
    }
  }

  processNode(root, null, fileFQNPrefix);

  return { chunks, refs };
}
```

## File: src/parser/languages/python.ts

### src.parser.languages.python.LanguageDefinition (lines 1-9)
```typescript
interface LanguageDefinition {
  name: string;
  containerTypes: string[];
  memberTypes: string[];
  topLevelTypes: string[];
  getFQN: (node: any, parentFQN: string | null) => string;
  getDocstring: (node: any) => string | null;
  getReferences: (node: any) => string[];
}
```

### src.parser.languages.python.PythonDefinition (lines 11-53)
```typescript
const PythonDefinition: LanguageDefinition = {
  name: "python",
  containerTypes: ["class_definition"],
  memberTypes: ["function_definition"], // Inside class, it's a method
  topLevelTypes: [
    "function_definition",
    "import_from_statement",
    "import_statement",
    "expression_statement", // Could be global variables
  ],
  getFQN: (node, parentFQN) => {
    const nameNode = node.childForFieldName("name");
    const name = nameNode ? nameNode.text : "anonymous";
    return parentFQN ? `${parentFQN}.${name}` : name;
  },
  getDocstring: (node) => {
    // Python docstrings are usually the first string expression in the body
    const body = node.childForFieldName("body");
    if (body) {
      const firstChild = body.child(0);
      if (firstChild && firstChild.type === "expression_statement") {
        const stringNode = firstChild.child(0);
        if (stringNode && stringNode.type === "string") {
          return stringNode.text;
        }
      }
    }
    return null;
  },
  getReferences: (node) => {
    const refs = new Set<string>();
    function walk(n: any) {
      if (n.type === "identifier") {
        refs.add(n.text);
      }
      for (let i = 0; i < n.childCount; i++) {
        walk(n.child(i));
      }
    }
    walk(node);
    return Array.from(refs);
  },
};
```

## File: src/parser/languages/typescript.ts

### src.parser.languages.typescript.LanguageDefinition (lines 1-9)
```typescript
interface LanguageDefinition {
  name: string;
  containerTypes: string[];
  memberTypes: string[];
  topLevelTypes: string[];
  getFQN: (node: any, parentFQN: string | null) => string;
  getDocstring: (node: any) => string | null;
  getReferences: (node: any) => string[];
}
```

### src.parser.languages.typescript.TypeScriptDefinition (lines 11-65)
```typescript
const TypeScriptDefinition: LanguageDefinition = {
  name: "typescript",
  containerTypes: ["class_declaration"],
  memberTypes: ["method_definition", "public_field_definition"],
  topLevelTypes: [
    "function_declaration",
    "interface_declaration",
    "type_alias_declaration",
    "import_declaration",
    "lexical_declaration",
  ],
  getFQN: (node, parentFQN) => {
    let name = "anonymous";
    if (node.type === "lexical_declaration") {
      // Find the first variable name
      const declarator = node.namedChildren.find(c => c.type === "variable_declarator");
      if (declarator) {
        name = declarator.childForFieldName("name")?.text || "anonymous";
      }
    } else {
      const nameNode = node.childForFieldName("name");
      if (nameNode) name = nameNode.text;
    }

    if (name === "anonymous") {
      name = `anonymous_${node.startPosition.row + 1}`;
    }
    
    return parentFQN ? `${parentFQN}.${name}` : name;
  },
  getDocstring: (node) => {
    let target = node;
    if (node.parent && node.parent.type === "export_statement") {
      target = node.parent;
    }
    let prev = target.previousNamedSibling;
    if (prev && prev.type === "comment") {
      return prev.text;
    }
    return null;
  },
  getReferences: (node) => {
    const refs = new Set<string>();
    function walk(n: any) {
      if (n.type === "identifier" || n.type === "type_identifier") {
        refs.add(n.text);
      }
      for (let i = 0; i < n.childCount; i++) {
        walk(n.child(i));
      }
    }
    walk(node);
    return Array.from(refs);
  },
};
```

## File: src/parser/symbolExtractor.ts

### src.parser.symbolExtractor.getFileFQNPrefix (lines 7-14)
```typescript
function getFileFQNPrefix(relativePath: string): string {
  const parts = relativePath.split(path.sep);
  const fileName = parts.pop() || "";
  const baseName = fileName.replace(/\.[^/.]+$/, ""); // Strip extension
  
  const fqnParts = [...parts, baseName].filter(Boolean);
  return fqnParts.join(".");
}
```

### src.parser.symbolExtractor.buildFQN (lines 19-21)
```typescript
function buildFQN(name: string, parentFQN: string): string {
  return `${parentFQN}.${name}`;
}
```

## File: src/queue.ts

### src.queue.connection (lines 4-6)
```typescript
const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null,
});
```

### src.queue.scanQueue (lines 8-10)
```typescript
const scanQueue = new Queue('scan-queue', {
  connection,
});
```

### src.queue.notifyQueue (lines 12-14)
```typescript
const notifyQueue = new Queue('notify-queue', {
  connection,
});
```

### src.queue.addScanJob (lines 16-22)
```typescript
async function addScanJob(siteId: string, scanId: string, url: string) {
  await scanQueue.add('site-scan', {
    siteId,
    scanId,
    url,
  });
}
```

### src.queue.addNotifyJob (lines 24-30)
```typescript
async function addNotifyJob(scanId: string, siteUrl: string, userId: string) {
  await notifyQueue.add('send-notification', {
    scanId,
    siteUrl,
    userId,
  });
}
```

## File: src/retrieval/assembler.ts

### src.retrieval.assembler.expandGraph (lines 9-43)
```typescript
function expandGraph(
  candidates: Map<string, ScoredChunk>,
  budget: number,
  db: Database
): Map<string, ScoredChunk> {
  const edgeTypes = ["calls", "extends", "implements"] as any;
  
  for (let depth = 1; depth <= 3; depth++) {
    const currentTokens = Array.from(candidates.values()).reduce((sum, c) => sum + countTokens(c.chunk.rawText), 0);
    if (currentTokens > budget * 0.5) break;

    const proximity = depth === 1 ? 1.0 : (depth === 2 ? 0.6 : 0.3);
    const newNeighbors: Chunk[] = [];

    for (const scored of Array.from(candidates.values())) {
      newNeighbors.push(...getDependencies(scored.chunk.id, 1, edgeTypes, db));
      newNeighbors.push(...getDependents(scored.chunk.id, 1, edgeTypes, db));
    }

    for (const chunk of newNeighbors) {
      if (!candidates.has(chunk.id)) {
        candidates.set(chunk.id, {
          chunk,
          score: 0,
          vectorScore: 0,
          graphProximity: proximity,
          gitBoost: 0,
          alwaysInclude: false,
        });
      }
    }
  }

  return candidates;
}
```

### src.retrieval.assembler.assembleContext (lines 48-107)
```typescript
function assembleContext(
  sortedChunks: ScoredChunk[],
  budget: number,
  db: Database
): string {
  let currentTokens = 0;
  const included = new Map<string, Chunk>();

  // 1. Always include parents/containers first
  for (const sc of sortedChunks) {
    if (sc.alwaysInclude) {
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    }
  }

  // 2. Include other chunks greedily
  for (const sc of sortedChunks) {
    if (included.has(sc.chunk.id)) continue;

    if (sc.chunk.chunkType === "class_container") {
      // If it's a container, we include it and its top 2 methods if they were found
      // For simplicity, we just include the container for now as requested
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    } else {
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    }
  }

  // 3. Format as Markdown
  const filesMap = new Map<string, Chunk[]>();
  for (const chunk of Array.from(included.values())) {
    if (!filesMap.has(chunk.filePath)) filesMap.set(chunk.filePath, []);
    filesMap.get(chunk.filePath)!.push(chunk);
  }

  let output = "";
  for (const [filePath, chunks] of Array.from(filesMap.entries())) {
    output += `## File: ${filePath}\n\n`;
    for (const chunk of chunks.sort((a, b) => a.startLine - b.startLine)) {
      output += `### ${chunk.fqn} (lines ${chunk.startLine}-${chunk.endLine})\n`;
      output += "```" + chunk.language + "\n";
      output += chunk.rawText + "\n";
      output += "```\n\n";
    }
  }

  return output;
}
```

## File: src/retrieval/queryEngine.ts

### src.retrieval.queryEngine.retrieveContext (lines 12-86)
```typescript
async function retrieveContext(
  query: string,
  options: QueryOptions,
  db: Database
): Promise<string> {
  // 1. Vector Search
  const queryVector = await embedQuery(query);
  const vectorStore = new VectorStore();
  await vectorStore.init();
  const searchResults = vectorStore.search(queryVector, options.topK);

  const candidates = new Map<string, ScoredChunk>();

  // Fetch metadata from SQLite
  for (const res of searchResults) {
    if (!res.chunkId) continue;
    const chunkRow = db.prepare("SELECT * FROM chunks WHERE id = ?").get(res.chunkId) as any;
    if (chunkRow) {
      const chunk = mapDbRowToChunk(chunkRow);
      candidates.set(chunk.id, {
        chunk,
        score: 0,
        vectorScore: 1 - res.score, // HNSW distances to similarity
        graphProximity: 0,
        gitBoost: 0,
        alwaysInclude: false,
      });

      // 7.3 Parent Context Injection
      if (chunk.parentId) {
        const parentRow = db.prepare("SELECT * FROM chunks WHERE id = ?").get(chunk.parentId) as any;
        if (parentRow) {
          const parent = mapDbRowToChunk(parentRow);
          candidates.set(parent.id, {
            chunk: parent,
            score: 0,
            vectorScore: 0,
            graphProximity: 0,
            gitBoost: 0,
            alwaysInclude: true,
          });
        }
      }
    }
  }

  // 7.4 Adaptive Graph Expansion
  expandGraph(candidates, options.tokenBudget, db);

  // 7.5 Git Priority Boost
  const recentFiles = new Set(getRecentChanges());
  for (const sc of Array.from(candidates.values())) {
    if (recentFiles.has(sc.chunk.filePath)) {
      sc.gitBoost = 0.5;
    }
    if (options.anchorFile && sc.chunk.filePath === options.anchorFile) {
      sc.gitBoost = 1.0;
    }
  }

  // 7.6 Scoring & Ranking
  const scoredList = Array.from(candidates.values()).map(sc => {
    sc.score = calculateFinalScore(sc, options.weights);
    return sc;
  });

  scoredList.sort((a, b) => {
    if (a.alwaysInclude && !b.alwaysInclude) return -1;
    if (!a.alwaysInclude && b.alwaysInclude) return 1;
    return b.score - a.score;
  });

  // 7.7 Token Budget Assembly
  return assembleContext(scoredList, options.tokenBudget, db);
}
```

### src.retrieval.queryEngine.mapDbRowToChunk (lines 88-104)
```typescript
function mapDbRowToChunk(row: any): Chunk {
  return {
    id: row.id,
    fqn: row.fqn,
    shortName: row.short_name,
    chunkType: row.chunk_type,
    chunkLevel: row.chunk_level,
    parentId: row.parent_id,
    filePath: row.file_path,
    startLine: row.start_line,
    endLine: row.end_line,
    rawText: row.raw_text,
    docstring: row.docstring,
    exported: !!row.exported,
    language: row.language,
  };
}
```

## File: src/retrieval/scorer.ts

### src.retrieval.scorer.calculateFinalScore (lines 6-15)
```typescript
function calculateFinalScore(
  chunk: ScoredChunk,
  weights: ScoringWeights
): number {
  return (
    (chunk.vectorScore * weights.vector) +
    (chunk.graphProximity * weights.graph) +
    (chunk.gitBoost * weights.git)
  );
}
```

## File: src/scheduler.ts

### src.scheduler.startScheduler (lines 9-45)
```typescript
function startScheduler() {
  console.log('[Scheduler] Security Scan Scheduler started. Running every minute for testing...');

  // Running every minute for testing (Production should be '0 * * * *')
  cron.schedule('* * * * *', async () => {
    console.log(`[Scheduler] 🕒 Checking for scheduled scans at ${new Date().toISOString()}`);
    
    try {
      const sitesToScan = await prisma.site.findMany({
        where: {
          nextScanAt: {
            lte: new Date(),
          },
        },
      });

      console.log(`[Scheduler] Found ${sitesToScan.length} sites due for scanning.`);

      for (const site of sitesToScan) {
        // 1. Create a new PENDING scan record
        const scan = await prisma.scan.create({
          data: {
            siteId: site.id,
            status: 'PENDING',
          },
        });

        // 2. Enqueue the background job
        await addScanJob(site.id, scan.id, site.url);
        
        console.log(`[Scheduler] 🚀 Enqueued scheduled scan for ${site.url} (Scan ID: ${scan.id})`);
      }
    } catch (err: any) {
      console.error(`[Scheduler] Error during scheduled check: ${err.message}`);
    }
  });
}
```

## File: src/test_checker.ts

### src.test_checker.test (lines 8-30)
```typescript
async function test() {
  const url = process.argv[2] || 'https://google.com';

  const checkers: Checker[] = [
    new SSLChecker(),
    new DNSChecker(),
    new HeadersChecker(),
    new ExposedFilesChecker(),
    new MalwareChecker(),
  ];

  console.log(`--- Testing all checkers with ${url} ---`);

  for (const checker of checkers) {
    try {
      const result = await checker.run(url);
      console.log(`\n[${result.checkerName}] Results:`);
      console.log(JSON.stringify(result, null, 2));
    } catch (err: any) {
      console.error(`[${checker.constructor.name}] FAILED: ${err.message}`);
    }
  }
}
```

## File: src/types.ts

### src.types.ChunkType (lines 1-7)
```typescript
type ChunkType =
  | "function"
  | "class_container"
  | "method"
  | "interface"
  | "type_definition"
  | "import_block";
```

### src.types.ChunkLevel (lines 9-9)
```typescript
type ChunkLevel = "top_level" | "container" | "member";
```

### src.types.EdgeType (lines 11-11)
```typescript
type EdgeType = "calls" | "imports" | "extends" | "implements";
```

### src.types.Chunk (lines 13-27)
```typescript
interface Chunk {
  id: string;                  // stable hash of filePath + symbolFQN
  fqn: string;                 // fully qualified name: module.ClassName.methodName
  shortName: string;
  chunkType: ChunkType;
  chunkLevel: ChunkLevel;
  parentId: string | null;     // null for top-level, container chunk ID for methods
  filePath: string;            // relative to project root
  startLine: number;
  endLine: number;
  rawText: string;
  docstring: string | null;
  exported: boolean;
  language: string;
}
```

### src.types.Edge (lines 29-33)
```typescript
interface Edge {
  fromChunkId: string;
  toChunkId: string;
  edgeType: EdgeType;
}
```

### src.types.UnresolvedRef (lines 35-38)
```typescript
interface UnresolvedRef {
  fromChunkId: string;
  rawReference: string;
}
```

### src.types.ScoredChunk (lines 40-47)
```typescript
interface ScoredChunk {
  chunk: Chunk;
  score: number;
  vectorScore: number;
  graphProximity: number;
  gitBoost: number;
  alwaysInclude: boolean;      // true for parent containers of retrieved members
}
```

### src.types.SourceFile (lines 49-54)
```typescript
interface SourceFile {
  absolutePath: string;
  relativePath: string;
  language: string;
  hash: string;
}
```

### src.types.Manifest (lines 56-58)
```typescript
interface Manifest {
  files: Record<string, string>; // relativePath -> hash
}
```

### src.types.ScoringWeights (lines 60-64)
```typescript
interface ScoringWeights {
  vector: number;
  graph: number;
  git: number;
}
```

### src.types.QueryOptions (lines 66-71)
```typescript
interface QueryOptions {
  tokenBudget: number;
  topK: number;
  anchorFile?: string;
  weights: ScoringWeights;
}
```

## File: src/utils/configLoader.ts

### src.utils.configLoader.AppConfig (lines 4-17)
```typescript
interface AppConfig {
  ignore?: string[];
  budget?: number;
  queryBudget?: number;
  topK?: number;
  scoringWeights?: {
    vector: number;
    graph: number;
    git: number;
  };
  adaptiveDepthThreshold?: number;
  outputFile?: string;
  embeddingModel?: string;
}
```

### src.utils.configLoader.DEFAULT_CONFIG (lines 19-31)
```typescript
const DEFAULT_CONFIG: AppConfig = {
  budget: 80000,
  queryBudget: 16000,
  topK: 20,
  scoringWeights: {
    vector: 0.6,
    graph: 0.25,
    git: 0.15,
  },
  adaptiveDepthThreshold: 0.5,
  outputFile: "CODEBASE.md",
  embeddingModel: "text-embedding-004",
};
```

### src.utils.configLoader.loadConfig (lines 33-42)
```typescript
async function loadConfig(rootDir: string): Promise<AppConfig> {
  const configPath = path.join(rootDir, ".context-engine.json");
  try {
    const content = await fs.readFile(configPath, "utf-8");
    const userConfig = JSON.parse(content);
    return { ...DEFAULT_CONFIG, ...userConfig };
  } catch {
    return DEFAULT_CONFIG;
  }
}
```

## File: src/utils/hasher.ts

### src.utils.hasher.computeHash (lines 7-10)
```typescript
async function computeHash(filePath: string): Promise<string> {
  const content = await readFile(filePath);
  return createHash("md5").update(content).digest("hex");
}
```

## File: src/utils/tokenCounter.ts

### src.utils.tokenCounter.encoding (lines 3-3)
```typescript
const encoding = get_encoding("cl100k_base");
```

### src.utils.tokenCounter.countTokens (lines 8-10)
```typescript
function countTokens(text: string): number {
  return encoding.encode(text).length;
}
```

## File: src/verify_db.ts

### src.verify_db.verify (lines 3-17)
```typescript
async function verify() {
  console.log('Verifying tables in Postgres...');
  try {
    const result = await prisma.$queryRaw<any[]>`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `;
    console.log('Tables found:', result.map((r) => r.table_name).join(', '));
  } catch (err) {
    console.error('Error verifying tables:', err);
  } finally {
    await prisma.$disconnect();
  }
}
```

## File: src/walker/fileWalker.ts

### src.walker.fileWalker.DEFAULT_IGNORE (lines 9-40)
```typescript
const DEFAULT_IGNORE = [
  "**/.git/**",
  "**/node_modules/**",
  "**/.next/**",
  "**/.vercel/**",
  "**/.turbo/**",
  "**/dist/**",
  "**/build/**",
  "**/out/**",
  "**/coverage/**",
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "bun.lock",
  "**/*.lock",
  "**/*.bin",
  "**/*.exe",
  "**/*.dll",
  "**/*.so",
  "**/*.dylib",
  "**/*.pyc",
  "**/*.png",
  "**/*.jpg",
  "**/*.jpeg",
  "**/*.gif",
  "**/*.svg",
  "**/*.ico",
  "**/*.woff",
  "**/*.woff2",
  "**/*.ttf",
  "**/*.eot",
];
```

### src.walker.fileWalker.MANIFEST_PATH (lines 42-42)
```typescript
const MANIFEST_PATH = ".context-engine/manifest.json";
```

### src.walker.fileWalker.loadManifest (lines 47-55)
```typescript
async function loadManifest(rootDir: string): Promise<Manifest> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  try {
    const content = await fs.readFile(fullPath, "utf-8");
    return JSON.parse(content) as Manifest;
  } catch (error) {
    return { files: {} };
  }
}
```

### src.walker.fileWalker.saveManifest (lines 60-65)
```typescript
async function saveManifest(rootDir: string, manifest: Manifest): Promise<void> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  const dir = path.dirname(fullPath);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(fullPath, JSON.stringify(manifest, null, 2), "utf-8");
}
```

### src.walker.fileWalker.walkProject (lines 70-121)
```typescript
async function walkProject(rootDir: string): Promise<SourceFile[]> {
  const ig = ignore().add(DEFAULT_IGNORE);
  
  // Load .contextignore if present
  try {
    const contextIgnorePath = path.join(rootDir, ".contextignore");
    const contextIgnoreContent = await fs.readFile(contextIgnorePath, "utf-8");
    ig.add(contextIgnoreContent);
  } catch (error) {
    // .contextignore not found, ignore
  }

  // Find all files
  const entries = await fg("**/*", {
    cwd: rootDir,
    absolute: true,
    dot: true,
  });

  const manifest = await loadManifest(rootDir);
  const sourceFiles: SourceFile[] = [];

  for (const absolutePath of entries) {
    const relativePath = path.relative(rootDir, absolutePath);
    
    // Skip ignored files
    if (ig.ignores(relativePath)) {
      continue;
    }

    // Detect language
    const language = detectLanguage(absolutePath);
    if (!language) {
      continue;
    }

    // Check hash
    const hash = await computeHash(absolutePath);
    const oldHash = manifest.files[relativePath];

    if (!oldHash || oldHash !== hash) {
      sourceFiles.push({
        absolutePath,
        relativePath,
        language,
        hash,
      });
    }
  }

  return sourceFiles;
}
```

## File: src/walker/languageDetector.ts

### src.walker.languageDetector.LANGUAGE_MAP (lines 4-17)
```typescript
const LANGUAGE_MAP: Record<string, string> = {
  ".ts": "typescript",
  ".tsx": "tsx",
  ".js": "javascript",
  ".jsx": "javascript",
  ".py": "python",
  ".rs": "rust",
  ".go": "go",
  ".java": "java",
  ".cpp": "cpp",
  ".c": "c",
  ".rb": "ruby",
  ".php": "php",
};
```

### src.walker.languageDetector.detectLanguage (lines 23-33)
```typescript
function detectLanguage(filePath: string): string | null {
  const ext = path.extname(filePath).toLowerCase();
  const lang = LANGUAGE_MAP[ext];

  if (!lang) {
    process.stderr.write(chalk.yellow(`Warning: Unknown file extension "${ext}" for ${filePath}. Skipping.\n`));
    return null;
  }

  return lang;
}
```

## File: src/worker.ts

### src.worker.connection (lines 13-15)
```typescript
const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null,
});
```

### src.worker.worker (lines 17-156)
```typescript
const worker = new Worker(
  'scan-queue',
  async (job) => {
    const { siteId, scanId, url } = job.data;
    console.log(`[Worker] ✨ Starting parallel scan for ${url} (Scan ID: ${scanId})`);

    const checkers = [
      new SSLChecker(),
      new DNSChecker(),
      new HeadersChecker(),
      new ExposedFilesChecker(),
      new MalwareChecker(),
    ];

    try {
      // Run ALL checkers in parallel
      const results = await Promise.all(checkers.map((c) => c.run(url)));
      const rawFindings = results.flatMap((r) => r.findings);

      // Baseline Processing
      const processedFindings: any[] = [];
      let score = 100;

      for (const f of rawFindings) {
        // Generate Fingerprint: Type + Description + Location
        const fingerprint = crypto
          .createHash('sha256')
          .update(`${f.type}:${f.description}:${f.location || ''}`)
          .digest('hex');

        // Look up previous baseline for this site and type
        const existingBaseline = await prisma.findingBaseline.findUnique({
          where: {
            siteId_type: {
              siteId,
              type: f.type,
            },
          },
        });

        let isNew = true;
        if (!existingBaseline) {
          // No baseline exists -> First time seeing this type. 
          // We mark it as "New" so the user gets notified on the first scan.
          isNew = true;
          await prisma.findingBaseline.create({
            data: { siteId, type: f.type, fingerprint },
          });
        } else if (existingBaseline.fingerprint === fingerprint) {
          // Fingerprint matches -> Recurring finding, not new
          isNew = false;
        } else {
          // Fingerprint differs -> This IS a new vulnerability/finding
          isNew = true;
          await prisma.findingBaseline.update({
            where: { id: existingBaseline.id },
            data: { fingerprint },
          });
        }

        processedFindings.push({ ...f, fingerprint, isNew });

        // Score deduction
        if (f.severity === Severity.CRITICAL) score -= 20;
        else if (f.severity === Severity.HIGH) score -= 10;
        else if (f.severity === Severity.MEDIUM) score -= 5;
        else if (f.severity === Severity.LOW) score -= 2;
      }

      score = Math.max(0, Math.min(score, 100));
      console.log(`[Worker] Scan completed. Calculated score: ${score}`);

      // Save Findings and Update Scan in one atomic transaction
      await prisma.$transaction(async (tx) => {
        // Create all findings
        await Promise.all(
          processedFindings.map((f) =>
            tx.finding.create({
              data: {
                scanId,
                type: f.type,
                severity: f.severity as any,
                confidence: f.confidence,
                isNew: f.isNew,
                fingerprint: f.fingerprint,
                description: f.description,
                location: f.location,
              },
            }),
          ),
        );

        // Update the scan status
        await tx.scan.update({
          where: { id: scanId },
          data: {
            status: 'COMPLETED',
            score,
            finishedAt: new Date(),
          },
        });

        // Intelligence: Calculate and set the next scheduled scan time
        const site = await tx.site.findUnique({ where: { id: siteId } });
        if (site) {
          const nextScanAt = new Date();
          // TESTING: Treat scanFrequency as MINUTES for rapid testing
          nextScanAt.setMinutes(nextScanAt.getMinutes() + site.scanFrequency);
          await tx.site.update({
            where: { id: siteId },
            data: { nextScanAt },
          });
          console.log(`[Worker] Site ${site.url} scheduled for next scan at ${nextScanAt.toISOString()}`);
        }
      });

      console.log(`[Worker] Database updated for Scan ID: ${scanId}`);

      // 🚨 Trigger Notifications for NEW findings
      if (processedFindings.some((f) => f.isNew)) {
        console.log(`[Worker] New findings detected! Triggering notifications...`);
        const site = await prisma.site.findUnique({ where: { id: siteId } });
        if (site) {
          await addNotifyJob(scanId, url, site.userId);
        }
      }
    } catch (err: any) {
      console.error(`[Worker] Error during scan ${scanId}: ${err.message}`);
      await prisma.scan.update({
        where: { id: scanId },
        data: {
          status: 'FAILED',
          finishedAt: new Date(),
        },
      });
      throw err;
    }
  },
  { connection },
);
```

