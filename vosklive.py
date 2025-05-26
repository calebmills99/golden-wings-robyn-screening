#!/usr/bin/env python3
"""
Golden Wings Robyn - Live Voice Transcription Tool
Simple voice-to-text utility for project notes and updates
"""

import json
import os
import sys
import queue
import sounddevice as sd
from vosk import Model, KaldiRecognizer

def main():
    # Check if model exists
    model_path = "vosk-model-small-en-us-0.15"
    if not os.path.exists(model_path):
        print(f"Please download the model from https://alphacephei.com/vosk/models and unpack to '{model_path}'")
        sys.exit(1)
    
    print("🎤 Golden Wings Voice Transcription Starting...")
    print("Loading model...")
    
    model = Model(model_path)
    rec = KaldiRecognizer(model, 16000)
    
    q = queue.Queue()
    
    def callback(indata, frames, time, status):
        """Audio callback function"""
        if status:
            print(status, file=sys.stderr)
        q.put(bytes(indata))
    
    # List audio devices
    print("\nAvailable audio devices:")
    print(sd.query_devices())
    
    device_info = sd.query_devices(None, 'input')
    samplerate = int(device_info['default_samplerate'])
    
    print(f"\n✨ Ready to transcribe! Using device: {device_info['name']}")
    print("🔊 Speak now... (Press Ctrl+C to stop)\n")
    
    try:
        with sd.RawInputStream(samplerate=samplerate, blocksize=8000, 
                               device=None, dtype='int16',
                               channels=1, callback=callback):
            
            while True:
                data = q.get()
                if rec.AcceptWaveform(data):
                    result = json.loads(rec.Result())
                    if result.get('text'):
                        print(f"📝 {result['text']}")
                else:
                    partial = json.loads(rec.PartialResult())
                    if partial.get('partial'):
                        print(f"... {partial['partial']}", end='\r')
    
    except KeyboardInterrupt:
        print("\n\n🌟 Golden Wings transcription ended. Thank you!")
    except Exception as e:
        print(f"\n❌ Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()