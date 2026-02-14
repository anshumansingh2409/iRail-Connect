import React, { useState, useEffect } from "react";
import {
  GoogleMap,
  Marker,
  InfoWindow,
  useJsApiLoader,
} from "@react-google-maps/api";
import { toast } from "sonner";
import { ZoomIn, ZoomOut, Navigation } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

// ---------------- Types ----------------
interface TrainType {
  id: string;
  number: string;
  name: string;
  type: string;
  location: { lat: number; lng: number };
  nextStation: string;
  currentStation: string;
  status: "running" | "stopped" | "delayed";
  zone?: string;
  division?: string;
}

// ---------------- Map Config ----------------
const containerStyle = { width: "100%", height: "100%" };
const center = { lat: 22.9734, lng: 78.6569 }; // India center

const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#1d2c4d" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8ec3b9" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#1a3646" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0e1626" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#1a2a3b" }] },
];

// Zone → divisions mapping (static)
const zoneDivisions: Record<string, string[]> = {
  "Central Railway": ["Mumbai", "Bhusawal", "Nagpur", "Solapur", "Pune"],
  "Eastern Railway": ["Howrah", "Sealdah", "Asansol", "Malda"],
  "Northern Railway": ["Delhi", "Ambala", "Firozpur", "Lucknow (NR)", "Moradabad"],
  "North Eastern Railway": ["Izzatnagar", "Lucknow (NER)", "Varanasi"],
  "Northeast Frontier Railway": [
    "Katihar",
    "Alipurduar",
    "Rangiya",
    "Lumding",
    "Tinsukia",
  ],
  "Southern Railway": [
    "Chennai",
    "Madurai",
    "Salem",
    "Tiruchirappalli",
    "Thiruvananthapuram",
    "Palakkad",
  ],
  "South Central Railway": [
    "Secunderabad",
    "Hyderabad",
    "Vijayawada",
    "Guntur",
    "Guntakal",
    "Nanded",
  ],
  "South Eastern Railway": ["Kharagpur", "Adra", "Chakradharpur", "Ranchi"],
  "Western Railway": [
    "Mumbai Central",
    "Ratlam",
    "Ahmedabad",
    "Rajkot",
    "Bhavnagar",
    "Vadodara",
  ],
  "West Central Railway": ["Jabalpur", "Bhopal", "Kota"],
};

// ---------------- Main Component ----------------
export default function RailwayMap() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY, // ✅ keep API key safe
  });

  const [zoomLevel, setZoomLevel] = useState(8);
  const [selectedTrain, setSelectedTrain] = useState<TrainType | null>(null);
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedDivision, setSelectedDivision] = useState<string>("");
  const [trains, setTrains] = useState<TrainType[]>([]);

  // ---------------- Fetch Live Trains from Python backend ----------------
  const fetchLiveTrains = async () => {
    try {
      const resp = await fetch("http://localhost:8000/api/trains/live"); // ✅ backend proxy
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

      const data = await resp.json();

      if (!data.data || !Array.isArray(data.data)) {
        toast.error("Unexpected train data format");
        return;
      }

      const mapped: TrainType[] = data.data.map((t: any, idx: number) => ({
        id: t.train_number || `train-${idx}`,
        number: t.train_number || "NA",
        name: t.train_name || "Unknown Train",
        type: t.type || "Express",
        location: {
          lat: t.current_lat ?? 0,
          lng: t.current_lng ?? 0,
        },
        currentStation: t.current_station_name || "",
        nextStation: t.next_station_name || "",
        status: "running",
        zone: t.zone,
        division: t.division,
      }));

      setTrains(mapped);
    } catch (err) {
      console.error("Error fetching live trains:", err);
      toast.error("Error fetching live train data");
    }
  };

  useEffect(() => {
    fetchLiveTrains();
    const interval = setInterval(fetchLiveTrains, 30 * 1000);
    return () => clearInterval(interval);
  }, []);

  // ---------------- Filtering ----------------
  const filteredTrains = trains.filter((train) => {
    if (selectedRegion !== "all") {
      if (train.zone !== selectedRegion) return false;
      if (selectedDivision && train.division !== selectedDivision) return false;
    }
    return true;
  });

  if (!isLoaded) return <div>Loading Map...</div>;

  return (
    <div className="flex h-screen w-screen bg-slate-900">
      {/* Map Section */}
      <div className="flex-1 relative h-full">
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={zoomLevel}
          options={{
            styles: darkMapStyle,
            streetViewControl: false,
            mapTypeControl: false,
          }}
        >
          {/* Train markers */}
          {filteredTrains.map((train) => (
            <Marker
              key={train.id}
              position={train.location}
              onClick={() => setSelectedTrain(train)}
              label={{
                text: train.number,
                color: "white",
                fontSize: "10px",
                fontWeight: "bold",
              }}
              icon={{
                path: google.maps.SymbolPath.CIRCLE,
                scale: 6,
                fillColor: "#22c55e",
                fillOpacity: 1,
                strokeWeight: 0,
              }}
            />
          ))}

          {/* Train Info Popup */}
          {selectedTrain && (
            <InfoWindow
              position={selectedTrain.location}
              onCloseClick={() => setSelectedTrain(null)}
            >
              <div className="text-white bg-gray-800 p-3 rounded shadow-md w-64 space-y-1">
                <div className="font-bold text-lg">{selectedTrain.name}</div>
                <div className="text-sm">Number: {selectedTrain.number}</div>
                <div className="text-sm">
                  Current: {selectedTrain.currentStation}
                </div>
                <div className="text-sm">
                  Next: {selectedTrain.nextStation}
                </div>
                {selectedTrain.zone && (
                  <div className="text-sm">Zone: {selectedTrain.zone}</div>
                )}
                {selectedTrain.division && (
                  <div className="text-sm">Division: {selectedTrain.division}</div>
                )}
              </div>
            </InfoWindow>
          )}
        </GoogleMap>

        {/* Zoom Controls */}
        <div className="absolute bottom-4 left-4 flex flex-col space-y-2">
          <Button
            size="icon"
            onClick={() => setZoomLevel((z) => Math.min(z + 1, 20))}
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            onClick={() => setZoomLevel((z) => Math.max(z - 1, 1))}
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Sidebar Control Panel */}
      <div className="w-80 bg-slate-800 border-l border-slate-700 p-4 space-y-4 overflow-y-auto">
        <Card className="bg-slate-900 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-sm flex items-center">
              <Navigation className="w-4 h-4 mr-2" /> Region Control
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Zone Selector */}
            <Label className="text-slate-300 text-sm">Railway Zone</Label>
            <Select
              value={selectedRegion}
              onValueChange={(val) => {
                setSelectedRegion(val);
                setSelectedDivision("");
              }}
            >
              <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Select zone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All India</SelectItem>
                {Object.keys(zoneDivisions).map((zone) => (
                  <SelectItem key={zone} value={zone}>
                    {zone}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Division Selector */}
            {selectedRegion !== "all" && (
              <>
                <Label className="text-slate-300 text-sm mt-2">Division</Label>
                <Select
                  value={selectedDivision}
                  onValueChange={setSelectedDivision}
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Select division" />
                  </SelectTrigger>
                  <SelectContent>
                    {zoneDivisions[selectedRegion].map((div) => (
                      <SelectItem key={div} value={div}>
                        {div}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
