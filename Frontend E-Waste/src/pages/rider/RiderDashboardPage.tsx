import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Package, MapPin, Clock, CheckCircle, XCircle } from "lucide-react";
import Button from "../../components/ui/Button";
import { Pickup, WasteItem } from "../../types";
import axios from "axios";
import { toast } from "react-toastify";

const RiderDashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "available" | "ongoing" | "completed"
  >("available");
  const [pickups, setPickups] = useState<(Pickup & { items: WasteItem[] })[]>(
    []
  );

  const [riders, setRiders] = useState<any[]>([]);

  // rider is stored as a plain _id string in localStorage
  const riderId = localStorage.getItem("rider");

  useEffect(() => {
    const fetchPickups = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/pickups");
        setPickups(response.data);
      } catch (error) {
        console.error("Error fetching pickups:", error);
      }
    };

    fetchPickups();
    const interval = setInterval(fetchPickups, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchRidersId = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/riders/riders"
        );
        setRiders(response.data);
      } catch (error) {
        console.error("Error fetching riders:", error);
      }
    };

    fetchRidersId();
  }, []);

  const handleAcceptPickup = async (pickupId: string) => {
    try {
      await axios.put(`http://localhost:5000/api/${pickupId}/accept`, {
        riderId: riderId,
      });

      console.log("Pickup accepted:", pickupId, "by rider:", riderId);

      // Fix: use _id consistently in the optimistic update
      setPickups((prev) =>
        prev.map((pickup) =>
          pickup._id === pickupId
            ? { ...pickup, status: "in-progress", riderId: riderId }
            : pickup
        )
      );
      toast.success("Pickup accepted!");
    } catch (error) {
      console.error("Error accepting pickup:", error);
      toast.error("Failed to accept pickup.");
    }
  };

  const handleCompletePickup = async (pickupId: string) => {
    try {
      await axios.put(`http://localhost:5000/api/${pickupId}/complete`, {
        riderId: riderId,
      });
      // Fix: use _id consistently
      setPickups((prev) =>
        prev.map((pickup) =>
          pickup._id === pickupId
            ? { ...pickup, status: "completed" }
            : pickup
        )
      );
      toast.success("Pickup marked as completed!");
    } catch (error) {
      console.error("Error completing pickup:", error);
      toast.error("Failed to complete pickup.");
    }
  };

  const handleDeclinePickup = async (pickupId: string) => {
    try {
      await axios.delete(`http://localhost:5000/api/${pickupId}`);
      setPickups((prev) => prev.filter((pickup) => pickup._id !== pickupId));
      toast.success("Pickup declined successfully!");
    } catch (error) {
      console.error("Error declining pickup:", error);
      toast.error("Failed to decline pickup.");
    }
  };

  const filteredPickups = pickups.filter((pickup) => {
    switch (activeTab) {
      case "available":
        return pickup.status === "pending";
      case "ongoing":
        return pickup.status === "in-progress" && pickup.riderId === riderId;
      case "completed":
        return pickup.status === "completed" && pickup.riderId === riderId;
      default:
        return false;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Rider Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Manage your pickup requests and deliveries
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-lg p-6 shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Available Pickups</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {pickups.filter((p) => p.status === "pending").length}
                </h3>
              </div>
              <Package className="h-8 w-8 text-blue-500" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-lg p-6 shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Ongoing</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {
                    pickups.filter(
                      (p) =>
                        p.status === "in-progress" && p.riderId === riderId
                    ).length
                  }
                </h3>
              </div>
              <Clock className="h-8 w-8 text-green-500" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-lg p-6 shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {
                    pickups.filter(
                      (p) => p.status === "completed" && p.riderId === riderId
                    ).length
                  }
                </h3>
              </div>
              <CheckCircle className="h-8 w-8 text-purple-500" />
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="border-b">
            <div className="flex">
              {["available", "ongoing", "completed"].map((tab) => (
                <button
                  key={tab}
                  className={`px-6 py-3 text-sm font-medium ${
                    activeTab === tab
                      ? "text-green-600 border-b-2 border-green-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                  onClick={() => setActiveTab(tab as any)}
                >
                  {tab[0].toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Pickup List */}
          <div className="divide-y">
            {filteredPickups.map((pickup) => {
              const item = pickup.items?.[0];
              return (
                // Fix: use _id as the key
                <motion.div
                  key={pickup._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-6"
                >
                  <div className="flex items-start space-x-4">
                    <img
                      src={item?.images?.[0] || (pickup as any).photos?.[0] || "#"}
                      alt={item?.title || "Waste item"}
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                    <div className="flex-grow">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {item?.title || "Pickup Request"}
                            </h3>
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                (pickup as any).type === "purchase"
                                  ? "bg-purple-100 text-purple-800"
                                  : "bg-green-100 text-green-800"
                              }`}
                            >
                              {(pickup as any).type === "purchase" ? "🛒 Purchase Delivery" : "♻️ Recycling Pickup"}
                            </span>
                          </div>
                          <p className="text-gray-600">
                            {item?.description || pickup.notes || "No description"}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            pickup.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : pickup.status === "in-progress"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {pickup.status}
                        </span>
                      </div>

                      <div className="mt-4 space-y-2">
                        <div className="flex items-center text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span className="text-sm">
                            {pickup.address || item?.location?.address || "No address"}
                          </span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Clock className="h-4 w-4 mr-2" />
                          <span className="text-sm">
                            Scheduled:{" "}
                            {pickup.scheduledDate
                              ? new Date(pickup.scheduledDate).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  }
                                )
                              : "Not scheduled"}
                            {pickup.scheduledTimeSlot
                              ? ` · ${pickup.scheduledTimeSlot}`
                              : ""}
                          </span>
                        </div>
                      </div>

                      {/* Pickup photos */}
                      {(pickup as any).photos?.length > 0 && (
                        <div className="mt-3 flex gap-2 flex-wrap">
                          {(pickup as any).photos.map((url: string, i: number) => (
                            <img
                              key={i}
                              src={url}
                              alt={`Pickup photo ${i + 1}`}
                              className="h-16 w-16 rounded-lg object-cover border border-gray-200"
                            />
                          ))}
                        </div>
                      )}

                      <div className="mt-4 flex space-x-4">
                        {pickup.status === "pending" && (
                          <Button
                            variant="primary"
                            onClick={() => handleAcceptPickup(pickup._id)}
                            icon={<CheckCircle className="h-4 w-4" />}
                          >
                            Accept Pickup
                          </Button>
                        )}
                        {pickup.status === "in-progress" &&
                          pickup.riderId === riderId && (
                            <Button
                              variant="primary"
                              onClick={() => handleCompletePickup(pickup._id)}
                              icon={<CheckCircle className="h-4 w-4" />}
                            >
                              Mark as Completed
                            </Button>
                          )}
                        {pickup.status === "pending" && (
                          <Button
                            variant="outline"
                            onClick={() => handleDeclinePickup(pickup._id)}
                            className="text-red-600 border-red-600 hover:bg-red-50"
                            icon={<XCircle className="h-4 w-4" />}
                          >
                            Decline
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {filteredPickups.length === 0 && (
              <div className="p-8 text-center">
                <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No pickups found
                </h3>
                <p className="text-gray-600">
                  {activeTab === "available"
                    ? "No available pickups at the moment"
                    : activeTab === "ongoing"
                    ? "No ongoing pickups"
                    : "No completed pickups"}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiderDashboardPage;
