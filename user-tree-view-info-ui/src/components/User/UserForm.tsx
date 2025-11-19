import React, { useState, useMemo, useEffect } from "react";
import {
  TextField,
  Button,
  Paper,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  CircularProgress,
  Stack,
  Alert,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";
import { useQuery } from "@apollo/client";
import { GET_CITIES, GET_COUNTRIES, GET_STATES } from "../../graphql/queries/locations";
import type { UserFormProps, UserFormValues } from "../../interface/types";

const emptyForm: UserFormValues = { name: "", email: "", countryId: "", stateId: "", cityId: "" };

export const UserForm = ({ initialData, onSubmit, loading, errorMessage, successMessage }: UserFormProps) => {
  const [formData, setFormData] = useState<UserFormValues>(initialData || emptyForm);

  // Sync form data when initialData changes (e.g., when navigating to edit mode)
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData(emptyForm);
    }
  }, [initialData]);

  const { data: countriesData, loading: loadingCountries } = useQuery(GET_COUNTRIES);
  const { data: statesData, loading: loadingStates } = useQuery(GET_STATES, {
    variables: { countryId: formData.countryId || null },
    skip: !formData.countryId,
  });
  const { data: citiesData, loading: loadingCities } = useQuery(GET_CITIES, {
    variables: { stateId: formData.stateId || null },
    skip: !formData.stateId,
  });

  const countries = useMemo(() => countriesData?.countries ?? [], [countriesData]);
  const states = useMemo(() => statesData?.states ?? [], [statesData]);
  const cities = useMemo(() => citiesData?.cities ?? [], [citiesData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCountryChange = (e: SelectChangeEvent) => {
    const countryId = e.target.value;
    setFormData((prev) => ({ ...prev, countryId, stateId: "", cityId: "" }));
  };

  const handleStateChange = (e: SelectChangeEvent) => {
    const stateId = e.target.value;
    setFormData((prev) => ({ ...prev, stateId, cityId: "" }));
  };

  const handleCityChange = (e: SelectChangeEvent) => {
    const cityId = e.target.value;
    setFormData((prev) => ({ ...prev, cityId }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onSubmit(formData);
      // Don't reset form here - parent component handles navigation/state
      // Form will be reset when navigating away or when initialData changes
    } catch (err) {
      console.error("Failed to submit user form", err);
    }
  };

  const isSubmitDisabled =
    !formData.name || !formData.email || !formData.countryId || !formData.stateId || !formData.cityId || !!loading;

  return (
    <Paper style={{ padding: 16, maxWidth: 480 }}>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
          {successMessage && <Alert severity="success">{successMessage}</Alert>}

          <TextField
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            fullWidth
            required
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            fullWidth
            required
          />

          <FormControl fullWidth required disabled={loadingCountries}>
            <InputLabel id="country-select-label">Country</InputLabel>
            <Select
              labelId="country-select-label"
              value={formData.countryId}
              label="Country"
              onChange={handleCountryChange}
            >
              <MenuItem value="" disabled>
                Select a country
              </MenuItem>
              {loadingCountries && (
                <MenuItem value="" disabled>
                  <CircularProgress size={18} />
                </MenuItem>
              )}
              {countries.map((country: { id: string; name: string }) => (
                <MenuItem key={country.id} value={country.id}>
                  {country.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth required disabled={!formData.countryId || loadingStates}>
            <InputLabel id="state-select-label">State</InputLabel>
            <Select
              labelId="state-select-label"
              value={formData.stateId}
              label="State"
              onChange={handleStateChange}
            >
              <MenuItem value="" disabled>
                {formData.countryId ? "Select a state" : "Select a country first"}
              </MenuItem>
              {loadingStates && (
                <MenuItem value="" disabled>
                  <CircularProgress size={18} />
                </MenuItem>
              )}
              {states.map((state: { id: string; name: string }) => (
                <MenuItem key={state.id} value={state.id}>
                  {state.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth required disabled={!formData.stateId || loadingCities}>
            <InputLabel id="city-select-label">City</InputLabel>
            <Select labelId="city-select-label" value={formData.cityId} label="City" onChange={handleCityChange}>
              <MenuItem value="" disabled>
                {formData.stateId ? "Select a city" : "Select a state first"}
              </MenuItem>
              {loadingCities && (
                <MenuItem value="" disabled>
                  <CircularProgress size={18} />
                </MenuItem>
              )}
              {cities.map((city: { id: string; name: string }) => (
                <MenuItem key={city.id} value={city.id}>
                  {city.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button type="submit" variant="contained" color="primary" disabled={isSubmitDisabled}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </Stack>
      </form>
    </Paper>
  );
};

export default UserForm;
