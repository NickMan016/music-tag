import { useState } from 'react';
import axios from 'axios';
import { AccessToken, Tracks } from '../interfaces/StepsInterfaces';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const API_URL = process.env.REACT_APP_API_URL || 'https://music-tag-api.onrender.com';

interface GetResponseTracks {
    tracks: Tracks
}

const INITIAL_STATE: Tracks = {
    href: '',
    items: [],
    limit: 0,
    next: null,
    offset: 0,
    previous: null,
    total: 0
}

const INITIAL_STATE_TOKEN: AccessToken = {
    access_token: '',
    expires_in: 0,
    token_type: ''
}

export const useAPISpotify = () => {
    const [token, setToken] = useState<AccessToken>(INITIAL_STATE_TOKEN);
    const [tracks, setTracks] = useState<Tracks>(INITIAL_STATE);
    const [_currentStep, setCurrentStep] = useState<number>(0);
    const MySwal = withReactContent(Swal);

    // Muestra un mensaje según el error. También cierra el diálogo de "Converting File...".
    const showError = (error: unknown) => {
        let text = 'Something went wrong. Please try again in a minute.';
        if (axios.isAxiosError(error) && error.response !== undefined) {
            if (error.response.status === 404) {
                text = 'That song was not found on Spotify.';
            } else if (error.response.status === 400) {
                text = 'The file or the song is not valid. Please upload an MP3 file and pick a song.';
            }
        }

        MySwal.fire({
            icon: 'error',
            title: 'Oops...',
            text
        });
    }

    const searchTrack = async (query: string) => {
        try {
            const { data: token } = await axios.get<AccessToken>(`${API_URL}/token`);
            setToken(token);

            const { data } = await axios.get<GetResponseTracks>(`https://api.spotify.com/v1/search?query=${encodeURIComponent(query)}&type=track`, {
                headers: {
                    Authorization: `${token.token_type} ${token.access_token}`
                }
            });

            setTracks(data.tracks);
            setCurrentStep(1);
        } catch (error) {
            showError(error);
        }
    }

    const convertTrack = async (file: File, query: string) => {
        const form = new FormData();
        form.append('file', file);
        form.append('track', query);

        try {
            const { data: id } = await axios.post<string>(`${API_URL}/file`, form);

            const { data: blob } = await axios.get(`${API_URL}/download/${id}/${encodeURIComponent(file.name)}`, {
                responseType: 'blob'
            });

            const href = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = href;
            link.setAttribute('download', file.name);
            document.body.appendChild(link);
            link.click();

            document.body.removeChild(link);
            URL.revokeObjectURL(href);

            // Si la limpieza falla no afecta al usuario: ya tiene su archivo.
            await axios.get(`${API_URL}/clean/${id}/${encodeURIComponent(file.name)}`).catch(() => undefined);

            MySwal.fire({
                icon: 'success',
                title: 'Converted File',
                showConfirmButton: false,
                timer: 2000
            });
        } catch (error) {
            showError(error);
        }
    }

    const navigateTracks = async (url: string) => {
        try {
            const { data } = await axios.get<GetResponseTracks>(url, {
                headers: {
                    Authorization: `${token.token_type} ${token.access_token}`
                }
            });

            setTracks(data.tracks);
        } catch (error) {
            showError(error);
        }
    }

    const clearSearch = () => {
        setTracks(INITIAL_STATE);
        setCurrentStep(0);
    }

    return {
        _currentStep,
        tracks,
        convertTrack,
        searchTrack,
        navigateTracks,
        clearSearch
    }
}